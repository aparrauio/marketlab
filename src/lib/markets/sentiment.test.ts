import { describe, expect, it } from "vitest";

import {
  buildChartPointsFromLedger,
  buildFlatChartPoints,
  computeYesChanceFromTotals,
  filterChartPointsByRange,
  NEUTRAL_YES_CHANCE,
  toYesChancePercent,
} from "@/lib/markets/sentiment";

describe("computeYesChanceFromTotals", () => {
  it("returns neutral baseline when totals are empty", () => {
    expect(computeYesChanceFromTotals(0, 0)).toBe(NEUTRAL_YES_CHANCE);
  });

  it("calculates yes chance from aggregate positions", () => {
    expect(computeYesChanceFromTotals(700, 300)).toBeCloseTo(0.7);
  });
});

describe("buildFlatChartPoints", () => {
  it("renders a flat current-state line", () => {
    const points = buildFlatChartPoints("2026-06-01T00:00:00.000Z", 0.5);

    expect(points).toHaveLength(2);
    expect(points[0].yesChance).toBe(0.5);
    expect(points[1].yesChance).toBe(0.5);
  });
});

describe("buildChartPointsFromLedger", () => {
  it("uses ledger trade history when side metadata is available", () => {
    const { points, hasHistory } = buildChartPointsFromLedger(
      [
        {
          amount_cents: -100,
          created_at: "2026-06-02T12:00:00.000Z",
          description: "side:yes",
          entry_type: "trade",
        },
        {
          amount_cents: -50,
          created_at: "2026-06-03T12:00:00.000Z",
          description: "side:no",
          entry_type: "trade",
        },
      ],
      "2026-06-01T00:00:00.000Z",
      0.67,
    );

    expect(hasHistory).toBe(true);
    expect(points.length).toBeGreaterThan(2);
    expect(points[1].yesChance).toBeCloseTo(1);
    expect(points[2].yesChance).toBeCloseTo(100 / 150);
  });

  it("falls back when ledger history is unavailable", () => {
    const { points, hasHistory } = buildChartPointsFromLedger(
      [],
      "2026-06-01T00:00:00.000Z",
      0.5,
    );

    expect(hasHistory).toBe(false);
    expect(points).toHaveLength(0);
  });
});

describe("filterChartPointsByRange", () => {
  it("filters chart points by selected range", () => {
    const now = new Date("2026-06-10T00:00:00.000Z").getTime();
    const points = [
      { at: "2026-06-01T00:00:00.000Z", yesChance: 0.5 },
      { at: "2026-06-08T00:00:00.000Z", yesChance: 0.6 },
      { at: "2026-06-09T00:00:00.000Z", yesChance: 0.7 },
    ];

    const filtered = filterChartPointsByRange(points, "7d", now);

    expect(filtered).toHaveLength(2);
    expect(filtered[0].yesChance).toBe(0.6);
  });
});

describe("toYesChancePercent", () => {
  it("formats yes chance percent for display", () => {
    expect(toYesChancePercent(0.667)).toBe(66.7);
  });
});
