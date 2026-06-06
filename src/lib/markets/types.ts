import type { Tables } from "@/lib/supabase/database.types";

export type Market = Tables<"markets">;

export type MarketStatus = "open" | "closed" | "resolved";

export type ChartRange = "7d" | "30d" | "all";

export type ProbabilityPoint = {
  at: string;
  yesChance: number;
};

export type MarketSentiment = {
  yesChance: number;
  yesChancePercent: number;
  aggregateAvailable: boolean;
  chartPoints: ProbabilityPoint[];
  flatFallback: boolean;
  chartLabel: string;
};
