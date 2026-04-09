"use client";

import { Activity } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ChainsTable } from "@/components/chains/ChainsTable";
import { ChainsBarChart } from "@/components/charts/ChainsBarChart";
import { DonutChart } from "@/components/charts/DonutChart";
import { useChains } from "@/hooks/useChains";
import { useUserPreferences } from "@/store/userPreferences";
import { formatCurrency } from "@/lib/utils";
import { CHAIN_COLORS } from "@/lib/constants";

export function ChainsPage() {
  const { chains, isLoading } = useChains();
  const { mode } = useUserPreferences();
  const top15 = chains.slice(0, 15);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-brand-400" aria-hidden />
          <h1 className="text-2xl font-bold text-zinc-100">Blockchain Comparison</h1>
        </div>
        <p className="mt-1 text-sm text-zinc-500">
          {mode === "beginner"
            ? "Compare how much money is deposited on different blockchain networks"
            : "TVL, growth, and market share across all tracked chains"}
        </p>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: mode === "beginner" ? "Total Chains" : "Active Chains", value: chains.length },
          {
            label: mode === "beginner" ? "Biggest Chain" : "Top Chain",
            value: chains[0]?.name ?? "—",
          },
          {
            label: mode === "beginner" ? "Top Chain's Deposits" : "Top Chain TVL",
            value: chains[0] ? formatCurrency(chains[0].tvl) : "—",
          },
          {
            label: mode === "beginner" ? "Top Chain Share" : "Concentration",
            value: chains[0] && chains.length > 0
              ? `${((chains[0].tvl / chains.reduce((s, c) => s + c.tvl, 0)) * 100).toFixed(1)}%`
              : "—",
          },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <p className="text-xs text-zinc-500 uppercase tracking-wider">{stat.label}</p>
            <p className="mt-1 text-xl font-bold tabular text-zinc-100">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>TVL by Chain</CardTitle>
            <p className="text-xs text-zinc-500">
              {mode === "beginner" ? "Total deposits on each blockchain network" : "Top 15 chains by TVL"}
            </p>
          </CardHeader>
          <CardContent>
            <ChainsBarChart
              data={top15.map((c) => ({ name: c.name, tvl: c.tvl }))}
              isLoading={isLoading}
              height={280}
            />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Market Share</CardTitle>
            <p className="text-xs text-zinc-500">
              {mode === "beginner" ? "What fraction of DeFi each chain holds" : "Share of total TVL"}
            </p>
          </CardHeader>
          <CardContent>
            <DonutChart
              data={top15.map((c) => ({ name: c.name, value: c.tvl }))}
              isLoading={isLoading}
              height={180}
            />
            <div className="mt-3 space-y-1.5">
              {top15.slice(0, 6).map((chain) => {
                const total = chains.reduce((s, c) => s + c.tvl, 0);
                const pct = total > 0 ? (chain.tvl / total * 100).toFixed(1) : "0";
                return (
                  <div key={chain.name} className="flex items-center gap-2 text-xs">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ background: CHAIN_COLORS[chain.name] ?? "#0ea5e9" }}
                      aria-hidden
                    />
                    <span className="flex-1 truncate text-zinc-400">{chain.name}</span>
                    <span className="tabular text-zinc-500">{pct}%</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Full table */}
      <div>
        <h2 className="mb-3 text-lg font-semibold text-zinc-200">All Chains</h2>
        <ChainsTable />
      </div>
    </div>
  );
}
