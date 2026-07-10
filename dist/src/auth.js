// Minimal session auth, here so Clip 2 segment 2.5 has something real to explore in Plan mode.
import { randomUUID } from "node:crypto";
const sessions = new Map();
export function createSession(userId, ttlMs = 60 * 60 * 1000) {
    const token = randomUUID();
    sessions.set(token, { userId, expiresAt: Date.now() + ttlMs });
    return token;
}
export function verifyToken(token) {
    const session = sessions.get(token);
    if (!session)
        return null;
    if (session.expiresAt < Date.now()) {
        sessions.delete(token);
        return null;
    }
    return session;
}
export function requireAuth(token) {
    if (!token)
        throw new Error("missing token");
    const session = verifyToken(token);
    if (!session)
        throw new Error("invalid or expired token");
    return session;
}
