import Link from "next/link";
import { notFound } from "next/navigation";

import { MarketBuyPlaceholder } from "@/components/markets/market-buy-placeholder";
import { MarketStatusBadge } from "@/components/markets/market-status-badge";
import { ProbabilityChart } from "@/components/markets/probability-chart";
import { formatCloseDate } from "@/lib/markets/format";
import { fetchMarketById } from "@/lib/markets/queries";
import { getMarketSentiment } from "@/lib/markets/sentiment";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";

type MarketDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function MarketDetailPage({
  params,
}: MarketDetailPageProps) {
  const { id } = await params;
  const market = await fetchMarketById(id);

  if (!market) {
    notFound();
  }

  const sentiment = isSupabaseConfigured
    ? await getMarketSentiment(
        await createServerSupabaseClient(),
        market.id,
        market.created_at,
      )
    : {
        yesChance: 0.5,
        yesChancePercent: 50,
        aggregateAvailable: false,
        chartPoints: [
          { at: market.created_at, yesChance: 0.5 },
          { at: new Date().toISOString(), yesChance: 0.5 },
        ],
        flatFallback: true,
        chartLabel: "Current market balance (no historical price movement yet)",
      };

  return (
    <div className="space-y-6">
      <Link
        href="/markets"
        className="inline-flex text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        ← Back to markets
      </Link>

      <section className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-3">
            <MarketStatusBadge status={market.status} />
            <h1 className="text-3xl font-semibold tracking-tight text-card-foreground">
              {market.title}
            </h1>
            <p className="max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">
              {market.description}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-muted/30 px-4 py-3 text-sm">
            <p className="text-muted-foreground">Closes</p>
            <p className="mt-1 font-medium text-card-foreground">
              {formatCloseDate(market.close_date)}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-border px-4 py-3">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Yes outcome
            </p>
            <p className="mt-1 text-lg font-semibold text-card-foreground">
              {sentiment.yesChancePercent.toFixed(1)}% implied
            </p>
          </div>
          <div className="rounded-lg border border-border px-4 py-3">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              No outcome
            </p>
            <p className="mt-1 text-lg font-semibold text-card-foreground">
              {(100 - sentiment.yesChancePercent).toFixed(1)}% implied
            </p>
          </div>
        </div>

        {!sentiment.aggregateAvailable ? (
          <p className="mt-4 text-xs text-muted-foreground">
            Using a neutral 50% baseline because market-wide position totals are
            not available yet.
          </p>
        ) : null}
      </section>

      <ProbabilityChart
        points={sentiment.chartPoints}
        label={sentiment.chartLabel}
        flatFallback={sentiment.flatFallback}
      />

      <MarketBuyPlaceholder market={market} />
    </div>
  );
}
