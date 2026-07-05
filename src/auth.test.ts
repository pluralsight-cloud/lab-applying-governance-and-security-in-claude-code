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
});