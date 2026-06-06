import { describe, expect, it } from "vitest";

import {
  formatFakeBalance,
  formatFakeBalanceDetail,
} from "@/lib/auth/format-balance";

describe("formatFakeBalance", () => {
  it("formats cents as fake dollars", () => {
    expect(formatFakeBalance(1000)).toBe("$10.00 fake");
    expect(formatFakeBalance(100_000)).toBe("$1,000.00 fake");
  });
});

describe("formatFakeBalanceDetail", () => {
  it("includes both cents and dollar display", () => {
    expect(formatFakeBalanceDetail(1000)).toContain("1,000 fake cents");
    expect(formatFakeBalanceDetail(1000)).toContain("$10.00 fake");
  });
});
