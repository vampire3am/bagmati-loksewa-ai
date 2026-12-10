import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth/session";
import { isTrustedOrigin } from "@/lib/security/origin";

const ALLOWED_MIME = new Set([
  "application/pdf",
  "text/plain",
  "application/json",
  "text/csv",
]);
const MAX_BYTES = 10 * 1024 * 1024; // 10MB

export async function POST(request: Request) {
  if (!isTrustedOrigin(request)) {
    return NextResponse.json({ error: "Forbidden cross-origin request" }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user || (user.role !== "ADMIN" && user.role !== "REVIEWER")) {
    return NextResponse.json({ error: "Admin authentication required for uploads" }, { status: 403 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const category = String(formData.get("category") || "SYLLABUS_OR_PAPER");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "File exceeds 10MB limit" }, { status: 400 });
    }
    if (!ALLOWED_MIME.has(file.type)) {
      return NextResponse.json({ error: "Only PDF, JSON, CSV, or TXT files are permitted" }, { status: 400 });
    }

    const uploadsDir =
      process.env.VERCEL === "1"
        ? path.join("/tmp", "uploads")
        : path.join(process.cwd(), "uploads");
    await fs.mkdir(uploadsDir, { recursive: true });

    const ext = path.extname(file.name).replace(/[^a-zA-Z0-9.]/g, "") || ".bin";
    const safeName = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
    const fullPath = path.join(uploadsDir, safeName);
    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(fullPath, buffer);

    const asset = await prisma.uploadedAsset.create({
      data: {
        filename: safeName,
        originalName: file.name.slice(0, 200),
        mimeType: file.type,
        sizeBytes: file.size,
        storagePath: `uploads/${safeName}`,
        category,
        uploadedById: user.id,
      },
    });

    return NextResponse.json({ asset }, { status: 201 });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Secure upload failed" }, { status: 500 });
  }
}
