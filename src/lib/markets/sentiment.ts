import type { SupabaseClient } from "@supabase/supabase-js";
import type {
  ChartRange,
  MarketSentiment,
  ProbabilityPoint,
} from "@/lib/markets/types";
import type { Database } from "@/lib/supabase/database.types";

export const NEUTRAL_YES_CHANCE = 0.5;

type PositionRow = {
  yes_shares_cents: number;
  no_shares_cents: number;
};

type LedgerRow = {
  amount_cents: number;
  created_at: string;
  description: string | null;
  entry_type: string;
};

export function computeYesChanceFromTotals(
  yesTotal: number,
  noTotal: number,
): number {
  const total = yesTotal + noTotal;

  if (total <= 0) {
    return NEUTRAL_YES_CHANCE;
  }

  return yesTotal / total;
}

export function toYesChancePercent(yesChance: number): number {
  return Math.round(yesChance * 1000) / 10;
}

function parseTradeSide(description: string | null): "yes" | "no" | null {
  if (!description) {
    return null;
  }

  const match = description.match(/side:(yes|no)/i);
  return match ? (match[1].toLowerCase() as "yes" | "no") : null;
}

export function buildChartPointsFromLedger(
  ledgerRows: LedgerRow[],
  createdAt: string,
  currentYesChance: number,
): { points: ProbabilityPoint[]; hasHistory: boolean } {
  const trades = ledgerRows
    .filter((row) => row.entry_type === "trade")
    .map((row) => ({
      at: row.created_at,
      side: parseTradeSide(row.description),
      amount: Math.abs(row.amount_cents),
    }))
    .filter((row) => row.side && row.amount > 0)
    .sort((a, b) => new Date(a.at).getTime() - new Date(b.at).getTime());

  if (trades.length === 0) {
    return { points: [], hasHistory: false };
  }

  let yesTotal = 0;
  let noTotal = 0;
  const points: ProbabilityPoint[] = [
    { at: createdAt, yesChance: NEUTRAL_YES_CHANCE },
  ];

  for (const trade of trades) {
    if (trade.side === "yes") {
      yesTotal += trade.amount;
    } else {
      noTotal += trade.amount;
    }

    points.push({
      at: trade.at,
      yesChance: computeYesChanceFromTotals(yesTotal, noTotal),
    });
  }

  points.push({ at: new Date().toISOString(), yesChance: currentYesChance });

  return { points, hasHistory: true };
}

export function filterChartPointsByRange(
  points: ProbabilityPoint[],
  range: ChartRange,
  now = Date.now(),
): ProbabilityPoint[] {
  if (points.length === 0 || range === "all") {
    return points;
  }

  const rangeMs =
    range === "7d" ? 7 * 24 * 60 * 60 * 1000 : 30 * 24 * 60 * 60 * 1000;
  const cutoff = now - rangeMs;

  const filtered = points.filter(
    (point) => new Date(point.at).getTime() >= cutoff,
  );

  if (filtered.length === 0) {
    return [points[points.length - 1]];
  }

  return filtered;
}

export function buildFlatChartPoints(
  createdAt: string,
  yesChance: number,
): ProbabilityPoint[] {
  return [
    { at: createdAt, yesChance },
    { at: new Date().toISOString(), yesChance },
  ];
}

export async function fetchMarketPositionTotals(
  supabase: SupabaseClient<Database>,
  marketId: string,
): Promise<{ yesTotal: number; noTotal: number; aggregateAvailable: boolean }> {
  const { data, error } = await supabase
    .from("positions")
    .select("yes_shares_cents, no_shares_cents")
    .eq("market_id", marketId);

  if (error || !data || data.length === 0) {
    return { yesTotal: 0, noTotal: 0, aggregateAvailable: false };
  }

  const totals = (data as PositionRow[]).reduce(
    (acc, row) => ({
      yesTotal: acc.yesTotal + row.yes_shares_cents,
      noTotal: acc.noTotal + row.no_shares_cents,
    }),
    { yesTotal: 0, noTotal: 0 },
  );

  return {
    ...totals,
    aggregateAvailable: totals.yesTotal + totals.noTotal > 0,
  };
}

export async function fetchMarketLedgerRows(
  supabase: SupabaseClient<Database>,
  marketId: string,
): Promise<LedgerRow[]> {
  const { data, error } = await supabase
    .from("ledger_entries")
    .select("amount_cents, created_at, description, entry_type")
    .eq("market_id", marketId)
    .order("created_at", { ascending: true });

  if (error || !data) {
    return [];
  }

  return data as LedgerRow[];
}

export async function getMarketSentiment(
  supabase: SupabaseClient<Database>,
  marketId: string,
  createdAt: string,
): Promise<MarketSentiment> {
  const [positionTotals, ledgerRows] = await Promise.all([
    fetchMarketPositionTotals(supabase, marketId),
    fetchMarketLedgerRows(supabase, marketId),
  ]);

  const yesChance = positionTotals.aggregateAvailable
    ? computeYesChanceFromTotals(
        positionTotals.yesTotal,
        positionTotals.noTotal,
      )
    : NEUTRAL_YES_CHANCE;

  const { points, hasHistory } = buildChartPointsFromLedger(
    ledgerRows,
    createdAt,
    yesChance,
  );

  const flatFallback = !hasHistory;
  const chartPoints = flatFallback
    ? buildFlatChartPoints(createdAt, yesChance)
    : points;

  return {
    yesChance,
    yesChancePercent: toYesChancePercent(yesChance),
    aggregateAvailable: positionTotals.aggregateAvailable,
    chartPoints,
    flatFallback,
    chartLabel: flatFallback
      ? "Current market balance (no historical price movement yet)"
      : "Yes probability over time",
  };
}
