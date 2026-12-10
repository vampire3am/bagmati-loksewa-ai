import { prisma } from "@/lib/db";

const VECTOR_DIM = 96;

function tokenizeMultilingual(text: string): string[] {
  const normalized = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .trim();
  if (!normalized) return [];
  const words = normalized.split(/\s+/).filter((w) => w.length >= 2);
  const tokens: string[] = [...words];
  // Add character 3-grams for Devanagari morphological & bilingual fuzzy recall
  for (const w of words) {
    if (w.length >= 4) {
      for (let i = 0; i <= w.length - 3; i++) {
        tokens.push(w.slice(i, i + 3));
      }
    }
  }
  return tokens;
}

function hashTokenToBucket(token: string, dim: number): number {
  let hash = 2166136261;
  for (let i = 0; i < token.length; i++) {
    hash ^= token.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash) % dim;
}

/**
 * Deterministic multilingual hashing projection vector (supports Devanagari + English)
 * for zero-dependency local RAG; seamlessly replaceable with pgvector + OpenAI/Gemini embeddings.
 */
export function computeLocalEmbedding(text: string): number[] {
  const vec = new Array<number>(VECTOR_DIM).fill(0);
  const tokens = tokenizeMultilingual(text);
  for (const tok of tokens) {
    const idx = hashTokenToBucket(tok, VECTOR_DIM);
    vec[idx] += 1;
  }
  const norm = Math.sqrt(vec.reduce((sum, v) => sum + v * v, 0));
  if (norm === 0) return vec;
  return vec.map((v) => Number((v / norm).toFixed(5)));
}

export function cosineSimilarity(a: number[], b: number[]): number {
  const len = Math.min(a.length, b.length);
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < len; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

export interface RetrievedChunk {
  id: string;
  sourceType: string;
  title: string;
  content: string;
  citation: string;
  sourceUrl: string;
  verified: boolean;
  score: number;
}

export async function searchKnowledgeBase(
  query: string,
  options: { unitId?: string | null; limit?: number } = {}
): Promise<RetrievedChunk[]> {
  const limit = options.limit ?? 5;
  const queryVec = computeLocalEmbedding(query);
  const queryWords = new Set(
    query
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .split(/\s+/)
      .filter((w) => w.length >= 2)
  );

  const chunks = await prisma.knowledgeChunk.findMany({
    where: options.unitId
      ? { OR: [{ unitId: options.unitId }, { sourceType: "LAW" }, { sourceType: "SYLLABUS" }] }
      : undefined,
    take: 400,
  });

  const scored = chunks.map((chunk) => {
    let vec: number[] = [];
    try {
      vec = JSON.parse(chunk.embeddingJson) as number[];
    } catch {
      vec = computeLocalEmbedding(chunk.content);
    }
    const cos = cosineSimilarity(queryVec, vec);
    const haystack = `${chunk.title} ${chunk.content} ${chunk.citation}`.toLowerCase();
    let keywordHits = 0;
    for (const w of queryWords) {
      if (haystack.includes(w)) keywordHits += 1;
    }
    const keywordScore = queryWords.size > 0 ? keywordHits / queryWords.size : 0;
    const unitBoost = options.unitId && chunk.unitId === options.unitId ? 0.25 : 0;
    const verifiedBoost = chunk.verified ? 0.05 : 0;
    const score = cos * 0.55 + keywordScore * 0.45 + unitBoost + verifiedBoost;

    return {
      id: chunk.id,
      sourceType: chunk.sourceType,
      title: chunk.title,
      content: chunk.content,
      citation: chunk.citation,
      sourceUrl: chunk.sourceUrl,
      verified: chunk.verified,
      score,
    };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
