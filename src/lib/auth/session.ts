import { cookies } from "next/headers";
import { prisma } from "@/lib/db";
import { generateToken, hashToken } from "./password";

export const SESSION_COOKIE_NAME = "bagmati_loksewa_session";
const SESSION_DURATION_MS = 1000 * 60 * 60 * 24 * 14; // 14 days

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: string;
  preferredLang: string;
  dailyStudyHours: number;
  targetExamDate: Date | null;
  streakDays: number;
}

export async function createSession(userId: string): Promise<string> {
  const token = generateToken();
  const tokenHash = hashToken(token);
  const expiresAt = new Date(Date.now() + SESSION_DURATION_MS);

  await prisma.session.create({
    data: { userId, tokenHash, expiresAt },
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });

  return token;
}

export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (token) {
    const tokenHash = hashToken(token);
    await prisma.session.deleteMany({ where: { tokenHash } });
  }
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;

  const tokenHash = hashToken(token);
  const session = await prisma.session.findUnique({
    where: { tokenHash },
    include: { user: true },
  });

  if (!session || session.expiresAt < new Date()) {
    if (session) {
      await prisma.session.delete({ where: { id: session.id } }).catch(() => {});
    }
    return null;
  }

  return {
    id: session.user.id,
    email: session.user.email,
    name: session.user.name,
    role: session.user.role,
    preferredLang: session.user.preferredLang,
    dailyStudyHours: session.user.dailyStudyHours,
    targetExamDate: session.user.targetExamDate,
    streakDays: session.user.streakDays,
  };
}

/**
 * Returns the logged-in user, or falls back to the seeded demo student for seamless read/practice
 * exploration while still requiring explicit login for account-specific admin mutations.
 */
export async function getActiveOrDemoUser(): Promise<AuthUser | null> {
  const current = await getCurrentUser();
  if (current) return current;

  const demo = await prisma.user.findUnique({
    where: { email: "student@bagmatiloksewa.np" },
  });
  if (!demo) return null;

  return {
    id: demo.id,
    email: demo.email,
    name: demo.name,
    role: demo.role,
    preferredLang: demo.preferredLang,
    dailyStudyHours: demo.dailyStudyHours,
    targetExamDate: demo.targetExamDate,
    streakDays: demo.streakDays,
  };
}
