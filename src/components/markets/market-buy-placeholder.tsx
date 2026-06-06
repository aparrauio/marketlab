import { isMarketBuyable } from "@/lib/markets/is-market-buyable";
import type { Market } from "@/lib/markets/types";

export function MarketBuyPlaceholder({
  market,
}: {
  market: Pick<Market, "status" | "close_date">;
}) {
  const buyable = isMarketBuyable(market);

  return (
    <section className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h3 className="text-base font-semibold text-card-foreground">Trade</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {buyable
          ? "Buying and selling will be added in a later workshop step."
          : "Buying is unavailable while this market is closed or past its close date."}
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-border bg-muted/40 px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Yes
          </p>
          <p className="mt-1 text-sm text-card-foreground">Coming soon</p>
        </div>
        <div className="rounded-lg border border-border bg-muted/40 px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            No
          </p>
          <p className="mt-1 text-sm text-card-foreground">Coming soon</p>
        </div>
      </div>
    </section>
  );
}
