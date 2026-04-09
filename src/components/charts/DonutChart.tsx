"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { formatCurrency } from "@/lib/utils";
import { CHAIN_COLORS } from "@/lib/constants";
import { Skeleton } from "@/components/ui/skeleton";

interface DonutData {
  name: string;
  value: number;
}

interface DonutChartProps {
  data: DonutData[];
  isLoading?: boolean;
  height?: number;
  colorKey?: "chain" | "custom";
  colors?: string[];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 shadow-xl">
      <p className="text-xs font-semibold text-zinc-200 mb-0.5">{payload[0].name}</p>
      <p className="tabular text-sm text-zinc-100">{formatCurrency(payload[0].value)}</p>
      <p className="tabular text-xs text-zinc-500">{payload[0].payload.percent?.toFixed(1)}%</p>
    </div>
  );
}

const DEFAULT_COLORS = ["#0ea5e9", "#8b5cf6", "#22c55e", "#f59e0b", "#ef4444", "#14b8a6", "#f97316", "#6366f1"];

export function DonutChart({ data, isLoading, height = 200, colors }: DonutChartProps) {
  if (isLoading) return <Skeleton style={{ height }} className="w-full" />;

  const total = data.reduce((s, d) => s + d.value, 0);
  const withPercent = data.map((d) => ({ ...d, percent: (d.value / total) * 100 }));
  const top = withPercent.slice(0, 8);

  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie
          data={top}
          innerRadius="55%"
          outerRadius="80%"
          paddingAngle={2}
          dataKey="value"
          strokeWidth={0}
        >
          {top.map((entry, i) => (
            <Cell
              key={entry.name}
              fill={colors?.[i] ?? CHAIN_COLORS[entry.name] ?? DEFAULT_COLORS[i % DEFAULT_COLORS.length]}
              opacity={0.9}
            />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
      </PieChart>
    </ResponsiveContainer>
  );
}
