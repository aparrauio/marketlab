import { describe, expect, it } from "vitest";

import {
  formatCloseDate,
  formatMarketStatus,
  getStatusTone,
} from "@/lib/markets/format";

describe("formatMarketStatus", () => {
  it("formats known market statuses", () => {
    expect(formatMarketStatus("open")).toBe("Open");
    expect(formatMarketStatus("closed")).toBe("Closed");
    expect(formatMarketStatus("resolved")).toBe("Resolved");
  });
});

describe("getStatusTone", () => {
  it("maps status values to badge tones", () => {
    expect(getStatusTone("open")).toBe("open");
    expect(getStatusTone("unknown")).toBe("default");
  });
});

describe("formatCloseDate", () => {
  it("formats close dates for cards and detail pages", () => {
    const formatted = formatCloseDate("2026-12-31T18:30:00.000Z");
    expect(formatted).toContain("2026");
  });
});
