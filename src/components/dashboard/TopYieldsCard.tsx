"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { RiskBadge } from "@/components/shared/RiskBadge";
import { useYields } from "@/hooks/useYields";
import { formatCurrency, formatAPY } from "@/lib/utils";
import { useUserPreferences } from "@/store/userPreferences";
import { Badge } from "@/components/ui/badge";

export function TopYieldsCard() {
  const { pools, isLoading } = useYields({ minApy: 1, maxApy: 500 });
  const { mode } = useUserPreferences();
  const top = pools.slice(0, 6);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Top Yields</CardTitle>
            <p className="mt-0.5 text-xs text-zinc-500">
              {mode === "beginner" ? "Best annual returns available in DeFi" : "Highest APY pools"}
            </p>
          </div>
          <Link href="/yields" className="flex items-center gap-1 text-xs text-brand-400 hover:text-brand-300">
            All yields <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {isLoading ? (
          <div className="space-y-px px-5 pb-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 py-2.5">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="ml-auto h-4 w-12" />
              </div>
            ))}
          </div>
        ) : (
          <div className="divide-y divide-zinc-800/60">
            {top.map((pool) => (
              <div key={pool.id} className="flex items-center gap-2 px-5 py-2.5">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-zinc-200">
                    {pool.symbol}
                  </p>
                  <p className="text-xs text-zinc-600">
                    {pool.protocol} · {pool.chain}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {pool.isStablecoin && (
                    <Badge variant="secondary" className="text-[10px]">Stable</Badge>
                  )}
                  <RiskBadge level={pool.riskLevel} showLabel={false} />
                  <div className="text-right">
                    <p className="tabular text-sm font-bold text-green-400">{formatAPY(pool.apy)}</p>
                    <p className="tabular text-[10px] text-zinc-600">{formatCurrency(pool.tvlUsd)} TVL</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
