"use client";

import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { filterChartPointsByRange } from "@/lib/markets/sentiment";
import type { ChartRange, ProbabilityPoint } from "@/lib/markets/types";

const RANGES: ChartRange[] = ["7d", "30d", "all"];

type ProbabilityChartProps = {
  points: ProbabilityPoint[];
  label: string;
  flatFallback: boolean;
};

function formatAxisDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(new Date(value));
}

export function ProbabilityChart({
  points,
  label,
  flatFallback,
}: ProbabilityChartProps) {
  const [range, setRange] = useState<ChartRange>("all");

  const visiblePoints = useMemo(
    () => filterChartPointsByRange(points, range),
    [points, range],
  );

  const width = 640;
  const height = 220;
  const padding = { top: 16, right: 16, bottom: 32, left: 40 };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;

  const minTime = new Date(visiblePoints[0]?.at ?? Date.now()).getTime();
  const maxTime = new Date(
    visiblePoints[visiblePoints.length - 1]?.at ?? Date.now(),
  ).getTime();
  const timeSpan = Math.max(maxTime - minTime, 1);

  const linePoints = visiblePoints
    .map((point) => {
      const x =
        padding.left +
        ((new Date(point.at).getTime() - minTime) / timeSpan) * plotWidth;
      const y = padding.top + (1 - point.yesChance) * plotHeight;
      return `${x},${y}`;
    })
    .join(" ");

  const latestChance =
    visiblePoints[visiblePoints.length - 1]?.yesChance ?? 0.5;

  return (
    <section className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-base font-semibold text-card-foreground">
            Yes probability
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{label}</p>
        </div>
        <div className="flex items-center gap-2">
          {RANGES.map((item) => (
            <Button
              key={item}
              type="button"
              size="xs"
              variant={range === item ? "default" : "outline"}
              onClick={() => setRange(item)}
            >
              {item === "all" ? "All" : item.toUpperCase()}
            </Button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="text-muted-foreground">Current Yes chance</span>
        <span className="font-semibold text-card-foreground">
          {(latestChance * 100).toFixed(1)}%
        </span>
      </div>

      <div className="mt-4 overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full min-w-[320px] text-muted-foreground"
          role="img"
          aria-label="Yes probability chart"
        >
          <title>Yes probability chart</title>
          {[0, 25, 50, 75, 100].map((tick) => {
            const y = padding.top + (1 - tick / 100) * plotHeight;
            return (
              <g key={tick}>
                <line
                  x1={padding.left}
                  x2={width - padding.right}
                  y1={y}
                  y2={y}
                  className="stroke-border"
                  strokeWidth="1"
                />
                <text
                  x={padding.left - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-muted-foreground text-[10px]"
                >
                  {tick}%
                </text>
              </g>
            );
          })}

          <polyline
            fill="none"
            points={linePoints}
            className="stroke-emerald-600 dark:stroke-emerald-400"
            strokeWidth="2.5"
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray={flatFallback ? "6 4" : undefined}
          />

          <text
            x={padding.left}
            y={height - 8}
            className="fill-muted-foreground text-[10px]"
          >
            {formatAxisDate(visiblePoints[0]?.at ?? new Date().toISOString())}
          </text>
          <text
            x={width - padding.right}
            y={height - 8}
            textAnchor="end"
            className="fill-muted-foreground text-[10px]"
          >
            {formatAxisDate(
              visiblePoints[visiblePoints.length - 1]?.at ??
                new Date().toISOString(),
            )}
          </text>
        </svg>
      </div>
    </section>
  );
}
