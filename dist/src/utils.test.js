import { describe, it, expect } from "vitest";
import { formatDate } from "./utils";
describe("formatDate", () => {
    it("formats a date as YYYY-MM-DD", () => {
        expect(formatDate(new Date(2026, 0, 5))).toBe("2026-01-05");
    });
    it("pads single digit months and days", () => {
        expect(formatDate(new Date(2026, 8, 9))).toBe("2026-09-09");
    });
    it("handles the end of the year", () => {
        expect(formatDate(new Date(2025, 11, 31))).toBe("2025-12-31");
    });
});
