"use client";

import { useState } from "react";
import { ArrowUpDown, ArrowUp, ArrowDown, AlertTriangle } from "lucide-react";
import { RiskBadge } from "@/components/shared/RiskBadge";
import { PercentageChange } from "@/components/shared/PercentageChange";
import { InfoTooltip } from "@/components/shared/InfoTooltip";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip } from "@/components/ui/tooltip";
import { formatCurrency, formatAPY } from "@/lib/utils";
import { useUserPreferences } from "@/store/userPreferences";
import type { YieldPool } from "@/types/yield";

type SortKey = "apy" | "tvlUsd" | "apyChange7d";

function SortIcon({ col, active, dir }: { col: string; active: string; dir: "asc" | "desc" }) {
  if (col !== active) return <ArrowUpDown className="h-3 w-3 opacity-40" aria-hidden />;
  return dir === "asc" ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />;
}

interface YieldsTableProps {
  pools: YieldPool[];
  isLoading: boolean;
}

export function YieldsTable({ pools, isLoading }: YieldsTableProps) {
  const { mode } = useUserPreferences();
  const [sortKey, setSortKey] = useState<SortKey>("apy");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const PER_PAGE = 50;

  function handleSort(key: SortKey) {
    if (key === sortKey) setSortDir(sortDir === "desc" ? "asc" : "desc");
    else { setSortKey(key); setSortDir("desc"); }
  }

  const sorted = [...pools].sort((a, b) => {
    const av = (a[sortKey] ?? 0) as number;
    const bv = (b[sortKey] ?? 0) as number;
    return sortDir === "desc" ? bv - av : av - bv;
  });

  const paginated = sorted.slice(0, page * PER_PAGE);
  const hasMore = paginated.length < sorted.length;

  const thClass = "px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider";
  const thBtn = "flex items-center gap-1 hover:text-zinc-300 transition-colors";

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto scrollbar-thin rounded-xl border border-zinc-800">
        <table className="w-full" aria-label="Yield opportunities table">
          <thead className="bg-zinc-900/80 border-b border-zinc-800">
            <tr>
              <th className={thClass}>Pool / Asset</th>
              <th className={thClass}>Protocol</th>
              <th className={thClass}>Chain</th>
              <th className={thClass}>
                <button className={thBtn} onClick={() => handleSort("apy")}>
                  {mode === "beginner" ? "Yearly Return" : "APY"}
                  <SortIcon col="apy" active={sortKey} dir={sortDir} />
                  <InfoTooltip term="apy" />
                </button>
              </th>
              {mode === "advanced" && (
                <>
                  <th className={thClass}>
                    <span className="flex items-center gap-1">
                      Base APY <InfoTooltip customText="The base return from fees, without reward tokens" />
                    </span>
                  </th>
                  <th className={thClass}>
                    <button className={thBtn} onClick={() => handleSort("apyChange7d")}>
                      7d Change <SortIcon col="apyChange7d" active={sortKey} dir={sortDir} />
                    </button>
                  </th>
                </>
              )}
              <th className={thClass}>
                <button className={thBtn} onClick={() => handleSort("tvlUsd")}>
                  {mode === "beginner" ? "Pool Size" : "TVL"}
                  <SortIcon col="tvlUsd" active={sortKey} dir={sortDir} />
                  <InfoTooltip term="tvl" />
                </button>
              </th>
              <th className={thClass}>
                {mode === "beginner" ? "Safety" : "Risk"}
                <InfoTooltip customText="Risk is calculated from APY volatility, pool size, impermanent loss risk, and protocol age" />
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60">
            {isLoading
              ? Array.from({ length: 20 }).map((_, i) => (
                  <tr key={i}>
                    {Array.from({ length: mode === "advanced" ? 8 : 6 }).map((_, j) => (
                      <td key={j} className="px-4 py-3">
                        <Skeleton className="h-4 w-full max-w-[120px]" />
                      </td>
                    ))}
                  </tr>
                ))
              : paginated.map((pool) => (
                  <tr key={pool.id} className="hover:bg-zinc-800/30 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-medium text-zinc-200">{pool.symbol}</span>
                        {pool.isStablecoin && (
                          <Badge variant="secondary" className="text-[10px]">Stable</Badge>
                        )}
                        {pool.hasILRisk && (
                          <Tooltip content={
                            <span>This pool has <strong>Impermanent Loss</strong> risk — if token prices diverge, you may end up with less value than if you&apos;d just held both tokens.</span>
                          }>
                            <span aria-label="Impermanent loss risk">
                              <AlertTriangle className="h-3 w-3 text-amber-500 cursor-help" aria-hidden />
                            </span>
                          </Tooltip>
                        )}
                        {pool.poolMeta && (
                          <Badge variant="outline" className="text-[10px]">{pool.poolMeta}</Badge>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-zinc-400">{pool.protocol}</td>
                    <td className="px-4 py-3">
                      <Badge variant="outline" className="text-xs">{pool.chain}</Badge>
                    </td>
                    <td className="px-4 py-3">
                      <span className="tabular text-sm font-bold text-green-400">{formatAPY(pool.apy)}</span>
                    </td>
                    {mode === "advanced" && (
                      <>
                        <td className="px-4 py-3 tabular text-sm text-zinc-400">
                          {pool.apyBase !== null ? formatAPY(pool.apyBase) : "—"}
                        </td>
                        <td className="px-4 py-3">
                          <PercentageChange value={pool.apyChange7d} />
                        </td>
                      </>
                    )}
                    <td className="px-4 py-3 tabular text-sm text-zinc-400">{formatCurrency(pool.tvlUsd)}</td>
                    <td className="px-4 py-3">
                      <RiskBadge level={pool.riskLevel} showLabel={mode === "beginner"} />
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>

      {!isLoading && hasMore && (
        <div className="flex justify-center">
          <button
            onClick={() => setPage(page + 1)}
            className="rounded-lg border border-zinc-700 bg-zinc-800 px-6 py-2 text-sm text-zinc-300 hover:bg-zinc-700 transition-colors"
          >
            Load more ({sorted.length - paginated.length} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
