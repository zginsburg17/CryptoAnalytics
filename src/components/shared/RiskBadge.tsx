"use client";

import { ShieldCheck, AlertTriangle, Flame, HelpCircle } from "lucide-react";
import { Tooltip } from "@/components/ui/tooltip";
import { RISK_LABELS, RISK_DESCRIPTIONS } from "@/lib/risk";
import { cn } from "@/lib/utils";
import type { RiskLevel } from "@/types/protocol";

interface RiskBadgeProps {
  level: RiskLevel;
  className?: string;
  showLabel?: boolean;
}

const RISK_STYLES: Record<RiskLevel, string> = {
  low: "bg-green-500/10 text-green-400 border-green-500/30",
  medium: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  high: "bg-red-500/10 text-red-400 border-red-500/30",
  unknown: "bg-zinc-700/40 text-zinc-500 border-zinc-600",
};

const RISK_ICONS: Record<RiskLevel, typeof ShieldCheck> = {
  low: ShieldCheck,
  medium: AlertTriangle,
  high: Flame,
  unknown: HelpCircle,
};

export function RiskBadge({ level, className, showLabel = true }: RiskBadgeProps) {
  const Icon = RISK_ICONS[level];
  const label = RISK_LABELS[level];
  const description = RISK_DESCRIPTIONS[level];

  return (
    <Tooltip
      content={
        <div className="space-y-1">
          <p className="font-semibold text-zinc-100">{label}</p>
          <p className="text-zinc-300">{description}</p>
        </div>
      }
    >
      <span
        className={cn(
          "inline-flex cursor-help items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium",
          RISK_STYLES[level],
          className
        )}
      >
        <Icon className="h-3 w-3" aria-hidden />
        {showLabel && label}
      </span>
    </Tooltip>
  );
}
