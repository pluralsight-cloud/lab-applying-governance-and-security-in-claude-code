import { describe, it, expect } from "vitest";
import { createSession, verifyToken, requireAuth } from "./auth";
describe("auth", () => {
    it("verifies a freshly created session", () => {
        const token = createSession("user-123");
        expect(verifyToken(token)?.userId).toBe("user-123");
    });
    it("returns null for an unknown token", () => {
        expect(verifyToken("not-a-real-token")).toBeNull();
    });
    it("throws when no token is supplied", () => {
        expect(() => requireAuth(undefined)).toThrow("missing token");
    });
    it("returns the session for a valid token", () => {
        const token = createSession("user-456");
        expect(requireAuth(token).userId).toBe("user-456");
    });
    it("throws for an invalid or expired token", () => {
        expect(() => requireAuth("not-a-real-token")).toThrow("invalid or expired token");
    });
    it("expires a session once its ttl has elapsed", () => {
        const token = createSession("user-789", -1);
        expect(verifyToken(token)).toBeNull();
    });
    it("removes an expired session so it cannot be reused", () => {
        const token = createSession("user-789", -1);
        verifyToken(token);
        expect(verifyToken(token)).toBeNull();
    });
});
