import type { MarketStatus } from "@/lib/markets/types";

const STATUS_LABELS: Record<MarketStatus, string> = {
  open: "Open",
  closed: "Closed",
  resolved: "Resolved",
};

export function formatMarketStatus(status: string): string {
  if (status in STATUS_LABELS) {
    return STATUS_LABELS[status as MarketStatus];
  }

  return status;
}

export function getStatusTone(
  status: string,
): "open" | "closed" | "resolved" | "default" {
  if (status === "open" || status === "closed" || status === "resolved") {
    return status;
  }

  return "default";
}

export function formatCloseDate(closeDate: string): string {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(closeDate));
}
