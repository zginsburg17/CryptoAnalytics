"use client";

import { useState } from "react";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { PercentageChange } from "@/components/shared/PercentageChange";
import { Skeleton } from "@/components/ui/skeleton";
import { InfoTooltip } from "@/components/shared/InfoTooltip";
import { useChains } from "@/hooks/useChains";
import { formatCurrency } from "@/lib/utils";
import { CHAIN_COLORS } from "@/lib/constants";
import { useUserPreferences } from "@/store/userPreferences";
import type { Chain } from "@/types/chain";

type SortKey = "name" | "tvl" | "change1d" | "change7d";
type SortDir = "asc" | "desc";

function SortIcon({ col, active, dir }: { col: string; active: string; dir: SortDir }) {
  if (col !== active) return <ArrowUpDown className="h-3 w-3 opacity-40" aria-hidden />;
  return dir === "asc" ? <ArrowUp className="h-3 w-3" aria-hidden /> : <ArrowDown className="h-3 w-3" aria-hidden />;
}

export function ChainsTable() {
  const { chains, isLoading } = useChains();
  const { mode } = useUserPreferences();
  const [sortKey, setSortKey] = useState<SortKey>("tvl");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  function handleSort(key: SortKey) {
    if (key === sortKey) setSortDir(sortDir === "desc" ? "asc" : "desc");
    else { setSortKey(key); setSortDir("desc"); }
  }

  const sorted = [...chains].sort((a, b) => {
    const av = (a[sortKey] ?? 0) as number;
    const bv = (b[sortKey] ?? 0) as number;
    return sortDir === "desc" ? bv - av : av - bv;
  });

  const thClass = "px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider";
  const thBtn = "flex items-center gap-1 hover:text-zinc-300 transition-colors";

  return (
    <div className="overflow-x-auto scrollbar-thin rounded-xl border border-zinc-800">
      <table className="w-full" aria-label="Blockchain comparison table">
        <thead className="bg-zinc-900/80 border-b border-zinc-800">
          <tr>
            <th className={`${thClass} sticky left-0 bg-zinc-900`}>#</th>
            <th className={`${thClass} sticky left-10 bg-zinc-900`}>
              <button className={thBtn} onClick={() => handleSort("name")}>
                Chain <SortIcon col="name" active={sortKey} dir={sortDir} />
              </button>
            </th>
            <th className={thClass}>
              <button className={thBtn} onClick={() => handleSort("tvl")}>
                {mode === "beginner" ? "Total Deposits" : "TVL"}
                <SortIcon col="tvl" active={sortKey} dir={sortDir} />
                <InfoTooltip term="tvl" />
              </button>
            </th>
            <th className={thClass}>
              <button className={thBtn} onClick={() => handleSort("change1d")}>
                24h Change <SortIcon col="change1d" active={sortKey} dir={sortDir} />
              </button>
            </th>
            <th className={thClass}>
              <button className={thBtn} onClick={() => handleSort("change7d")}>
                7d Change <SortIcon col="change7d" active={sortKey} dir={sortDir} />
              </button>
            </th>
            <th className={thClass}>Share of DeFi</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-800/60">
          {isLoading
            ? Array.from({ length: 15 }).map((_, i) => (
                <tr key={i}>
                  {Array.from({ length: 6 }).map((_, j) => (
                    <td key={j} className="px-4 py-3">
                      <Skeleton className="h-4 w-full max-w-[100px]" />
                    </td>
                  ))}
                </tr>
              ))
            : sorted.map((chain: Chain, i) => {
                const totalTvl = chains.reduce((s, c) => s + c.tvl, 0);
                const share = totalTvl > 0 ? (chain.tvl / totalTvl) * 100 : 0;
                return (
                  <tr key={chain.name} className="hover:bg-zinc-800/30 transition-colors">
                    <td className="px-4 py-3 text-xs text-zinc-600 sticky left-0 bg-zinc-950 group-hover:bg-zinc-900">
                      {i + 1}
                    </td>
                    <td className="px-4 py-3 sticky left-10 bg-zinc-950">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-2.5 w-2.5 rounded-full shrink-0"
                          style={{ background: CHAIN_COLORS[chain.name] ?? "#0ea5e9" }}
                          aria-hidden
                        />
                        <span className="text-sm font-medium text-zinc-200">{chain.name}</span>
                        {chain.tokenSymbol && (
                          <span className="text-xs text-zinc-600">{chain.tokenSymbol}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 tabular text-sm font-semibold text-zinc-200">
                      {formatCurrency(chain.tvl)}
                    </td>
                    <td className="px-4 py-3">
                      <PercentageChange value={chain.change1d} />
                    </td>
                    <td className="px-4 py-3">
                      <PercentageChange value={chain.change7d} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-24 overflow-hidden rounded-full bg-zinc-800">
                          <div
                            className="h-full rounded-full bg-brand-500 opacity-70"
                            style={{ width: `${Math.min(share * 2, 100)}%` }}
                            aria-hidden
                          />
                        </div>
                        <span className="tabular text-xs text-zinc-500">{share.toFixed(1)}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
        </tbody>
      </table>
    </div>
  );
}
