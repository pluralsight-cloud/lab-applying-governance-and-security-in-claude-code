// Minimal session auth, here so Clip 2 segment 2.5 has something real to explore in Plan mode.
import { randomUUID } from "node:crypto";

export interface Session {
  userId: string;
  expiresAt: number;
}

const sessions = new Map<string, Session>();

export function createSession(userId: string, ttlMs = 60 * 60 * 1000): string {
  const token = randomUUID();
  sessions.set(token, { userId, expiresAt: Date.now() + ttlMs });
  return token;
}

export function verifyToken(token: string): Session | null {
  const session = sessions.get(token);
  if (!session) return null;
  if (session.expiresAt < Date.now()) {
    sessions.delete(token);
    return null;
  }
  return session;
}

export function requireAuth(token: string | undefined): Session {
  if (!token) throw new Error("missing token");
  const session = verifyToken(token);
  if (!session) throw new Error("invalid or expired token");
  return session;
}