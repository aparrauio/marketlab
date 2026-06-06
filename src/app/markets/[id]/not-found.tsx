import Link from "next/link";

export default function MarketNotFound() {
  return (
    <div className="rounded-xl border border-border bg-card px-6 py-12 text-center">
      <h1 className="text-2xl font-semibold text-card-foreground">
        Market not found
      </h1>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
        This market does not exist or is no longer available.
      </p>
      <Link
        href="/markets"
        className="mt-6 inline-flex text-sm font-medium text-foreground underline-offset-4 hover:underline"
      >
        Back to markets
      </Link>
    </div>
  );
}
