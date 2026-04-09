"use client";

import { type LucideIcon, TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { InfoTooltip } from "@/components/shared/InfoTooltip";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  label: string;
  value: string;
  subValue?: string;
  change?: number | null;
  changeLabel?: string;
  tooltipTerm?: string;
  tooltipText?: string;
  icon?: LucideIcon;
  iconColor?: string;
  isLoading?: boolean;
  className?: string;
}

export function MetricCard({
  label,
  value,
  subValue,
  change,
  changeLabel = "24h",
  tooltipTerm,
  tooltipText,
  icon: Icon,
  iconColor = "text-brand-400",
  isLoading,
  className,
}: MetricCardProps) {
  if (isLoading) {
    return (
      <Card className={cn("p-5", className)}>
        <Skeleton className="h-4 w-24 mb-3" />
        <Skeleton className="h-8 w-32 mb-2" />
        <Skeleton className="h-3 w-20" />
      </Card>
    );
  }

  return (
    <Card className={cn("p-5", className)}>
      <CardContent className="p-0 space-y-2">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1 text-xs font-medium text-zinc-500 uppercase tracking-wider">
            {label}
            {(tooltipTerm || tooltipText) && (
              <InfoTooltip term={tooltipTerm} customText={tooltipText} />
            )}
          </span>
          {Icon && <Icon className={cn("h-4 w-4", iconColor)} aria-hidden />}
        </div>
        <p className="tabular text-2xl font-bold text-zinc-100 tracking-tight">{value}</p>
        <div className="flex items-center gap-2">
          {subValue && <span className="text-xs text-zinc-500">{subValue}</span>}
          {change !== null && change !== undefined && (
            <span
              className={cn(
                "inline-flex items-center gap-0.5 text-xs font-medium",
                change >= 0 ? "text-green-400" : "text-red-400"
              )}
            >
              {change >= 0 ? (
                <TrendingUp className="h-3 w-3" aria-hidden />
              ) : (
                <TrendingDown className="h-3 w-3" aria-hidden />
              )}
              {change >= 0 ? "+" : ""}
              {change.toFixed(2)}% {changeLabel}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
