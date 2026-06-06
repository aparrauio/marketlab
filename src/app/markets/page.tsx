import { EmptyMarkets } from "@/components/markets/empty-markets";
import { MarketCard } from "@/components/markets/market-card";
import { fetchMarkets } from "@/lib/markets/queries";

export default async function MarketsPage() {
  const markets = await fetchMarkets();

  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Fake-money markets
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Browse fictional Yes/No markets
        </h1>
        <p className="max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
          Explore workshop prediction markets using play money. Sign in is not
          required to browse open markets.
        </p>
      </section>

      {markets.length === 0 ? (
        <EmptyMarkets />
      ) : (
        <section className="grid gap-4 sm:grid-cols-2">
          {markets.map((market) => (
            <MarketCard key={market.id} market={market} />
          ))}
        </section>
      )}
    </div>
  );
}
