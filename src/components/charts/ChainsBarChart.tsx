"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { formatCurrency } from "@/lib/utils";
import { CHAIN_COLORS } from "@/lib/constants";
import { Skeleton } from "@/components/ui/skeleton";

interface ChainBarData {
  name: string;
  tvl: number;
}

interface ChainsBarChartProps {
  data: ChainBarData[];
  isLoading?: boolean;
  height?: number;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  const item = payload[0];
  return (
    <div className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 shadow-xl">
      <p className="text-xs font-semibold text-zinc-200 mb-0.5">{item.payload.name}</p>
      <p className="tabular text-sm text-zinc-100">{formatCurrency(item.value)}</p>
    </div>
  );
}

export function ChainsBarChart({ data, isLoading, height = 300 }: ChainsBarChartProps) {
  if (isLoading) return <Skeleton style={{ height }} className="w-full" />;

  const top = data.slice(0, 15);

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={top} margin={{ top: 4, right: 4, bottom: 20, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fontSize: 10, fill: "#71717a" }}
          axisLine={false}
          tickLine={false}
          angle={-40}
          textAnchor="end"
          interval={0}
        />
        <YAxis
          tickFormatter={(v) => formatCurrency(v)}
          tick={{ fontSize: 10, fill: "#71717a" }}
          axisLine={false}
          tickLine={false}
          width={60}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
        <Bar dataKey="tvl" radius={[4, 4, 0, 0]}>
          {top.map((entry) => (
            <Cell
              key={entry.name}
              fill={CHAIN_COLORS[entry.name] ?? "#0ea5e9"}
              fillOpacity={0.85}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
