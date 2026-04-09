"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { RiskBadge } from "@/components/shared/RiskBadge";
import { PercentageChange } from "@/components/shared/PercentageChange";
import { ProtocolLogo } from "@/components/shared/ProtocolLogo";
import { InfoTooltip } from "@/components/shared/InfoTooltip";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatCurrency } from "@/lib/utils";
import { useUserPreferences } from "@/store/userPreferences";
import { PROTOCOL_CATEGORIES } from "@/lib/constants";
import type { Protocol } from "@/types/protocol";

type SortKey = "tvl" | "tvlChange1d" | "tvlChange7d" | "mcap";

function SortIcon({ col, active, dir }: { col: string; active: string; dir: "asc" | "desc" }) {
  if (col !== active) return <ArrowUpDown className="h-3 w-3 opacity-40" aria-hidden />;
  return dir === "asc" ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />;
}

interface ProtocolsTableProps {
  protocols: Protocol[];
  isLoading: boolean;
}

export function ProtocolsTable({ protocols, isLoading }: ProtocolsTableProps) {
  const { mode } = useUserPreferences();
  const [sortKey, setSortKey] = useState<SortKey>("tvl");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const PER_PAGE = 50;

  function handleSort(key: SortKey) {
    if (key === sortKey) setSortDir(sortDir === "desc" ? "asc" : "desc");
    else { setSortKey(key); setSortDir("desc"); }
  }

  const sorted = [...protocols].sort((a, b) => {
    const av = ((a[sortKey] ?? 0) as number);
    const bv = ((b[sortKey] ?? 0) as number);
    return sortDir === "desc" ? bv - av : av - bv;
  });

  const paginated = sorted.slice(0, page * PER_PAGE);
  const hasMore = paginated.length < sorted.length;

  const thClass = "px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider";
  const thBtn = "flex items-center gap-1 hover:text-zinc-300 transition-colors";

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto scrollbar-thin rounded-xl border border-zinc-800">
        <table className="w-full" aria-label="DeFi protocols table">
          <thead className="bg-zinc-900/80 border-b border-zinc-800">
            <tr>
              <th className={`${thClass} w-8`}>#</th>
              <th className={thClass}>Protocol</th>
              <th className={thClass}>
                {mode === "beginner" ? "What It Does" : "Category"}
              </th>
              <th className={thClass}>Chains</th>
              <th className={thClass}>
                <button className={thBtn} onClick={() => handleSort("tvl")}>
                  {mode === "beginner" ? "Total Deposits" : "TVL"}
                  <SortIcon col="tvl" active={sortKey} dir={sortDir} />
                  <InfoTooltip term="tvl" />
                </button>
              </th>
              <th className={thClass}>
                <button className={thBtn} onClick={() => handleSort("tvlChange1d")}>
                  24h <SortIcon col="tvlChange1d" active={sortKey} dir={sortDir} />
                </button>
              </th>
              {mode === "advanced" && (
                <>
                  <th className={thClass}>
                    <button className={thBtn} onClick={() => handleSort("tvlChange7d")}>
                      7d <SortIcon col="tvlChange7d" active={sortKey} dir={sortDir} />
                    </button>
                  </th>
                  <th className={thClass}>
                    <button className={thBtn} onClick={() => handleSort("mcap")}>
                      Mcap <SortIcon col="mcap" active={sortKey} dir={sortDir} />
                    </button>
                  </th>
                  <th className={thClass}>
                    <span className="flex items-center gap-1">
                      Mcap/TVL
                      <InfoTooltip term="mcapTvl" />
                    </span>
                  </th>
                </>
              )}
              <th className={thClass}>{mode === "beginner" ? "Safety" : "Risk"}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60">
            {isLoading
              ? Array.from({ length: 20 }).map((_, i) => (
                  <tr key={i}>
                    {Array.from({ length: mode === "advanced" ? 9 : 7 }).map((_, j) => (
                      <td key={j} className="px-4 py-3">
                        <Skeleton className="h-4 w-full max-w-[120px]" />
                      </td>
                    ))}
                  </tr>
                ))
              : paginated.map((p, i) => (
                  <tr key={p.id} className="hover:bg-zinc-800/30 transition-colors group">
                    <td className="px-4 py-3 text-xs text-zinc-600">{i + 1}</td>
                    <td className="px-4 py-3">
                      <Link href={`/protocols/${p.slug}`} className="flex items-center gap-2.5">
                        <ProtocolLogo name={p.name} logo={p.logo} size={28} />
                        <div>
                          <p className="text-sm font-medium text-zinc-200 group-hover:text-white">{p.name}</p>
                          {mode === "beginner" && p.description && (
                            <p className="text-xs text-zinc-600 max-w-[180px] truncate">{p.description}</p>
                          )}
                        </div>
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant="secondary" className="text-xs whitespace-nowrap">
                        {mode === "beginner"
                          ? PROTOCOL_CATEGORIES[p.category]?.label ?? p.category
                          : p.category}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1 flex-wrap max-w-[120px]">
                        {p.chains.slice(0, 3).map((c) => (
                          <Badge key={c} variant="outline" className="text-[10px]">{c}</Badge>
                        ))}
                        {p.chains.length > 3 && (
                          <Badge variant="outline" className="text-[10px]">+{p.chains.length - 3}</Badge>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3 tabular text-sm font-semibold text-zinc-200">
                      {formatCurrency(p.tvl)}
                    </td>
                    <td className="px-4 py-3">
                      <PercentageChange value={p.tvlChange1d} />
                    </td>
                    {mode === "advanced" && (
                      <>
                        <td className="px-4 py-3">
                          <PercentageChange value={p.tvlChange7d} />
                        </td>
                        <td className="px-4 py-3 tabular text-sm text-zinc-400">
                          {p.mcap ? formatCurrency(p.mcap) : "—"}
                        </td>
                        <td className="px-4 py-3 tabular text-sm text-zinc-400">
                          {p.mcapToTvl !== null ? `${p.mcapToTvl.toFixed(2)}x` : "—"}
                        </td>
                      </>
                    )}
                    <td className="px-4 py-3">
                      <RiskBadge level={p.riskLevel} showLabel={mode === "beginner"} />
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
