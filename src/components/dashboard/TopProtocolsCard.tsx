"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { RiskBadge } from "@/components/shared/RiskBadge";
import { ProtocolLogo } from "@/components/shared/ProtocolLogo";
import { PercentageChange } from "@/components/shared/PercentageChange";
import { useProtocols } from "@/hooks/useProtocols";
import { formatCurrency } from "@/lib/utils";
import { useUserPreferences } from "@/store/userPreferences";
import { PROTOCOL_CATEGORIES } from "@/lib/constants";

export function TopProtocolsCard() {
  const { protocols, isLoading } = useProtocols();
  const { mode } = useUserPreferences();
  const top = protocols.slice(0, 7);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Top Protocols</CardTitle>
            <p className="mt-0.5 text-xs text-zinc-500">
              {mode === "beginner" ? "Most popular DeFi apps by total deposits" : "Ranked by TVL"}
            </p>
          </div>
          <Link href="/protocols" className="flex items-center gap-1 text-xs text-brand-400 hover:text-brand-300">
            See all <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {isLoading ? (
          <div className="space-y-px px-5 pb-4">
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 py-2.5">
                <Skeleton className="h-7 w-7 rounded-full" />
                <Skeleton className="h-4 w-28" />
                <Skeleton className="ml-auto h-4 w-16" />
              </div>
            ))}
          </div>
        ) : (
          <div className="divide-y divide-zinc-800/60">
            {top.map((p, i) => (
              <Link
                key={p.id}
                href={`/protocols/${p.slug}`}
                className="group flex items-center gap-3 px-5 py-2.5 hover:bg-zinc-800/40 transition-colors"
              >
                <span className="tabular w-4 text-xs text-zinc-600">{i + 1}</span>
                <ProtocolLogo name={p.name} logo={p.logo} size={28} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-zinc-200 group-hover:text-white">{p.name}</p>
                  {mode === "beginner" ? (
                    <p className="truncate text-xs text-zinc-600">
                      {PROTOCOL_CATEGORIES[p.category]?.description ?? p.category}
                    </p>
                  ) : (
                    <p className="text-xs text-zinc-600">{p.category}</p>
                  )}
                </div>
                <div className="flex flex-col items-end gap-0.5">
                  <span className="tabular text-sm font-semibold text-zinc-200">{formatCurrency(p.tvl)}</span>
                  <PercentageChange value={p.tvlChange1d} showIcon={false} className="text-xs" />
                </div>
                {mode === "advanced" && (
                  <RiskBadge level={p.riskLevel} showLabel={false} />
                )}
              </Link>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
