"use client";

import { useState, useMemo } from "react";
import { Coins, Info } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { YieldsTable } from "@/components/yields/YieldsTable";
import { YieldFiltersBar } from "@/components/yields/YieldFilters";
import { GlossaryTooltip } from "@/components/shared/InfoTooltip";
import { useYields } from "@/hooks/useYields";
import { useUserPreferences } from "@/store/userPreferences";
import type { YieldFilters } from "@/types/yield";

export function YieldsPageClient() {
  const { mode } = useUserPreferences();
  const [filters, setFilters] = useState<YieldFilters>({});
  const { pools, total, isLoading } = useYields(filters);

  // Get chains from a separate unfiltered call
  const { pools: allPools } = useYields({});
  const chains = useMemo(
    () => Array.from(new Set(allPools.map((p) => p.chain))).sort(),
    [allPools]
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <Coins className="h-5 w-5 text-brand-400" aria-hidden />
          <h1 className="text-2xl font-bold text-zinc-100">
            {mode === "beginner" ? "Earn Interest in DeFi" : "Yield Finder"}
          </h1>
        </div>
        <p className="mt-1 text-sm text-zinc-500">
          {mode === "beginner"
            ? "Find the best interest rates available in DeFi, with risk ratings explained in plain English"
            : "Filter and sort yield pools by APY, TVL, chain, and risk"}
        </p>
      </div>

      {/* Beginner explainer */}
      {mode === "beginner" && (
        <Card className="border-brand-500/30 bg-brand-500/5">
          <CardContent className="flex gap-3 p-4">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" aria-hidden />
            <div className="text-sm space-y-1">
              <p className="font-medium text-zinc-200">How do DeFi yields work?</p>
              <p className="text-zinc-400">
                When you deposit crypto into a DeFi protocol, you can earn interest — called{" "}
                <GlossaryTooltip term="APY" glossaryKey="apy" />. This comes from trading fees,
                lending interest, and sometimes bonus reward tokens. Returns are shown as yearly
                percentages, but they change constantly based on supply and demand.
              </p>
              <p className="text-zinc-500 text-xs">
                ⚠️ Higher yields usually mean higher risk. Always check the{" "}
                <strong className="text-zinc-400">Safety</strong> rating before depositing.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <YieldFiltersBar filters={filters} onChange={setFilters} chains={chains} />

      {/* Stats row */}
      {!isLoading && (
        <p className="text-xs text-zinc-600">
          Showing <span className="text-zinc-400 font-medium">{pools.length.toLocaleString()}</span> pools
          {filters.minApy !== undefined && ` with ${filters.minApy}%+ APY`}
          {" "} of {total.toLocaleString()} total
        </p>
      )}

      {/* Table */}
      <YieldsTable pools={pools} isLoading={isLoading} />
    </div>
  );
}
