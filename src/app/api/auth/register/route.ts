import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { hashPassword } from "@/lib/auth/password";
import { createSession } from "@/lib/auth/session";
import { checkRateLimit, getClientIp } from "@/lib/security/rate-limit";

const registerSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().max(160),
  password: z.string().min(6).max(128),
  preferredLang: z.enum(["ne", "en", "bilingual"]).optional(),
});

export async function POST(request: Request) {
  const rl = checkRateLimit(`register:${getClientIp(request)}`, 15, 60_000);
  if (!rl.allowed) {
    return NextResponse.json({ error: "Too many requests. Please wait a minute." }, { status: 429 });
  }

  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid input", details: parsed.error.flatten() }, { status: 400 });
    }

    const email = parsed.data.email.toLowerCase().trim();
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: "यो इमेल पहिले नै दर्ता भइसकेको छ। (Email already registered)" }, { status: 409 });
    }

    const user = await prisma.user.create({
      data: {
        name: parsed.data.name.trim(),
        email,
        passwordHash: hashPassword(parsed.data.password),
        role: "STUDENT",
        preferredLang: parsed.data.preferredLang ?? "ne",
        targetExamDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
      },
    });

    await createSession(user.id);

    return NextResponse.json(
      {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          preferredLang: user.preferredLang,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json({ error: "Registration failed" }, { status: 500 });
  }
}
