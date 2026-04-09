"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PercentageChange } from "@/components/shared/PercentageChange";
import { DonutChart } from "@/components/charts/DonutChart";
import { useChains } from "@/hooks/useChains";
import { formatCurrency } from "@/lib/utils";
import { CHAIN_COLORS } from "@/lib/constants";
import { useUserPreferences } from "@/store/userPreferences";

export function TopChainsCard() {
  const { chains, isLoading } = useChains();
  const { mode } = useUserPreferences();
  const top = chains.slice(0, 8);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Top Blockchains</CardTitle>
            <p className="mt-0.5 text-xs text-zinc-500">
              {mode === "beginner" ? "Which blockchain networks hold the most money" : "By TVL"}
            </p>
          </div>
          <Link href="/chains" className="flex items-center gap-1 text-xs text-brand-400 hover:text-brand-300">
            Compare all <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        <DonutChart
          data={top.map((c) => ({ name: c.name, value: c.tvl }))}
          isLoading={isLoading}
          height={160}
        />
        {isLoading ? (
          <div className="mt-3 space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-5 w-full" />
            ))}
          </div>
        ) : (
          <div className="mt-3 space-y-1.5">
            {top.slice(0, 5).map((chain) => (
              <div key={chain.name} className="flex items-center gap-2">
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ background: CHAIN_COLORS[chain.name] ?? "#0ea5e9" }}
                  aria-hidden
                />
                <span className="flex-1 truncate text-xs text-zinc-400">{chain.name}</span>
                <span className="tabular text-xs text-zinc-300">{formatCurrency(chain.tvl)}</span>
                <PercentageChange value={chain.change1d} showIcon={false} className="text-xs w-16 text-right" />
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
