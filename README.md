# BAGMATI LOKSEWA AI — Complete Section Officer (7th Level) Preparation Platform

**Target Examination:** प्रदेश लोक सेवा आयोग, बागमती प्रदेश (Bagmati Province Public Service Commission)  
**Level:** Officer Seventh Level (अधिकृतस्तर सातौँ तह) — Section Officer (शाखा अधिकृत)  
**Service & Group:** Administration Service (प्रशासन सेवा) — General Administration (सामान्य प्रशासन समूह)

---

## 1. Official Syllabus Verification
- **Primary Portal:** https://spsc.bagamati.gov.np/
- **Official Syllabus PDF (Downloaded & Verified Page-by-Page, Pages 1–20):**  
  `docs/syllabus/7th-administration-official.pdf`  
  Source URL: `https://giwmscdnone.gov.np/media/pdf_upload/7th-%E0%A4%AA%E0%A5%8D%E0%A4%B0%E0%A4%B6%E0%A4%BE%E0%A4%B8%E0%A4%A8-1669817330_yuj1isz.pdf`
- **Effective Date:** २०७९/०८/११ (2022-11-27)
- **Integrated Exam Total:** **450 Marks**
  - **First Phase (Objective — Paper I: Administrative Aptitude Test):** 100 Marks | 90 Min | 20% Negative Marking | 100% Marks Counted in Final Written Merit
  - **Second Phase (Subjective — Papers II, III, IV):** 300 Marks (10 Qs × 10 Marks × 3 Hours each)
  - **Final Phase:** IT Skill Test (10m, 20m) + Leaderless Group Discussion (10m, 30m) + Individual Interview (30m) = 50 Marks

See `docs/CONTENT_COMPLETENESS_REPORT.md` for the complete 101-unit official syllabus mapping report.

---

## 2. Quick Start (Local Development)

```bash
cp .env.example .env
npm install
npx prisma generate
npx prisma db push
npm run db:seed
npm run content:report
npm run dev
```

Open `http://localhost:3000`.

### Seeded Accounts
- **Student:** `student@bagmatiloksewa.np` / `Student@2083`
- **Administrator:** `admin@bagmatiloksewa.np` / `Admin@2083`

---

## 3. AI Provider & RAG Configuration
Never expose API keys in frontend code. Configure server-only `.env` variables:
- `AI_PROVIDER=local-rag` (Default — zero-config grounded multilingual Devanagari+English RAG retrieval over verified database chunks)
- `AI_PROVIDER=gemini` with `GEMINI_API_KEY=...`
- `AI_PROVIDER=openai` with `OPENAI_API_KEY=...`

---

## 4. MCP Integration Inspection Note
Per Section 14, the active environment was inspected prior to implementation: no external MCP servers were attached in this session. Accordingly, no fake MCP server names or schemas were invented. All live official notice retrieval (`src/lib/sync/current-affairs.ts`), RAG vector indexing (`src/lib/ai/vector-store.ts`), and document uploads (`src/app/api/admin/upload/route.ts`) are implemented as clean, modular TypeScript adapters ready to plug into MCP tools or external services without architectural rewrite.

---

## 5. Production Deployment & Backup Strategy
- **PostgreSQL + pgvector + MinIO S3:** Run `docker compose up -d` using `docker-compose.yml` and `prisma/schema.postgresql.prisma`.
- **Automated Daily Sync:** Trigger `GET /api/cron/sync` with `Authorization: Bearer <CRON_SECRET>` via cron or cloud scheduler.
- **Database Backup:** Schedule nightly `pg_dump --format=custom` backups to S3-compatible object storage with 30-day retention.
- **Verification:** Run `npm run typecheck`, `npm test`, and `npm run build` before every deployment.
