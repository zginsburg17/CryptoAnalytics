"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { format, fromUnixTime } from "date-fns";
import { formatCurrency } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

interface TvlDataPoint {
  date: number;
  tvl: number;
}

interface TvlAreaChartProps {
  data: TvlDataPoint[];
  isLoading?: boolean;
  color?: string;
  height?: number;
  days?: number;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 shadow-xl">
      <p className="text-xs text-zinc-400 mb-1">
        {format(fromUnixTime(label), "MMM d, yyyy")}
      </p>
      <p className="tabular text-sm font-semibold text-zinc-100">
        {formatCurrency(payload[0]?.value)}
      </p>
    </div>
  );
}

export function TvlAreaChart({
  data,
  isLoading,
  color = "#0ea5e9",
  height = 220,
  days = 365,
}: TvlAreaChartProps) {
  if (isLoading) {
    return <Skeleton style={{ height }} className="w-full" />;
  }

  const sliced = data.slice(-days);

  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={sliced} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id="tvlGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
            <stop offset="95%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
        <XAxis
          dataKey="date"
          tickFormatter={(v) => format(fromUnixTime(v), "MMM yy")}
          tick={{ fontSize: 10, fill: "#71717a" }}
          axisLine={false}
          tickLine={false}
          interval="preserveStartEnd"
          minTickGap={60}
        />
        <YAxis
          tickFormatter={(v) => formatCurrency(v)}
          tick={{ fontSize: 10, fill: "#71717a" }}
          axisLine={false}
          tickLine={false}
          width={60}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="tvl"
          stroke={color}
          strokeWidth={2}
          fill="url(#tvlGrad)"
          dot={false}
          activeDot={{ r: 4, fill: color }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
