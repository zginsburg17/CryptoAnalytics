import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface PercentageChangeProps {
  value: number | null | undefined;
  className?: string;
  showIcon?: boolean;
}

export function PercentageChange({ value, className, showIcon = true }: PercentageChangeProps) {
  if (value === null || value === undefined || isNaN(value)) {
    return <span className="text-zinc-600 tabular">—</span>;
  }
  const isPositive = value > 0;
  const isNeutral = value === 0;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 tabular text-sm font-medium",
        isNeutral ? "text-zinc-500" : isPositive ? "text-green-400" : "text-red-400",
        className
      )}
    >
      {showIcon && (
        isNeutral ? (
          <Minus className="h-3 w-3" aria-hidden />
        ) : isPositive ? (
          <TrendingUp className="h-3 w-3" aria-hidden />
        ) : (
          <TrendingDown className="h-3 w-3" aria-hidden />
        )
      )}
      {isPositive ? "+" : ""}{value.toFixed(2)}%
    </span>
  );
}
