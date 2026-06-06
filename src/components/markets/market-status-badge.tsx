import { formatMarketStatus, getStatusTone } from "@/lib/markets/format";
import { cn } from "@/lib/utils";

const toneClasses = {
  open: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  closed:
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  resolved: "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  default: "border-border bg-muted text-muted-foreground",
};

export function MarketStatusBadge({ status }: { status: string }) {
  const tone = getStatusTone(status);

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium",
        toneClasses[tone],
      )}
    >
      {formatMarketStatus(status)}
    </span>
  );
}
