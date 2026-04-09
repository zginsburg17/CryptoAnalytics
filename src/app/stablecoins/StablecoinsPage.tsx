"use client";

import useSWR from "swr";
import { DollarSign, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { GlossaryTooltip } from "@/components/shared/InfoTooltip";
import { useUserPreferences } from "@/store/userPreferences";
import { formatCurrency } from "@/lib/utils";
import type { Stablecoin } from "@/types/stablecoin";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

const MECH_LABELS: Record<string, { label: string; variant: "success" | "warning" | "destructive" | "secondary" }> = {
  "fiat-backed": { label: "Fiat Backed", variant: "success" },
  "crypto-backed": { label: "Crypto Backed", variant: "secondary" },
  "algorithmic": { label: "Algorithmic ⚠️", variant: "destructive" },
  "rwa": { label: "Real World Assets", variant: "secondary" },
};

export function StablecoinsPageClient() {
  const { data: stablecoins, isLoading } = useSWR<Stablecoin[]>("/api/stablecoins", fetcher, {
    refreshInterval: 60_000,
  });
  const { mode } = useUserPreferences();

  const totalSupply = stablecoins?.reduce((s, c) => s + c.circulating, 0) ?? 0;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <div className="flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-brand-400" aria-hidden />
          <h1 className="text-2xl font-bold text-zinc-100">
            {mode === "beginner" ? "Stable Cryptocurrencies" : "Stablecoins"}
          </h1>
        </div>
        <p className="mt-1 text-sm text-zinc-500">
          {mode === "beginner"
            ? "Cryptocurrencies designed to always be worth $1 — the backbone of DeFi"
            : "Circulating supply and peg data for all tracked stablecoins"}
        </p>
      </div>

      {/* Total */}
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
        <p className="text-xs text-zinc-500 uppercase tracking-wider">
          Total <GlossaryTooltip term="Stablecoin" glossaryKey="stablecoin" /> Supply
        </p>
        <p className="mt-1 text-3xl font-bold tabular text-zinc-100">{formatCurrency(totalSupply)}</p>
        <p className="mt-1 text-xs text-zinc-600">
          {stablecoins?.length ?? 0} stablecoins tracked
        </p>
      </div>

      {mode === "beginner" && (
        <div className="rounded-xl border border-brand-500/20 bg-brand-500/5 p-4 text-sm">
          <p className="font-medium text-zinc-200">What are stablecoins?</p>
          <p className="mt-1 text-zinc-400">
            <GlossaryTooltip term="Stablecoins" glossaryKey="stablecoin" /> are cryptocurrencies
            pegged to a stable asset like the US dollar. They&apos;re essential in DeFi because they let
            you participate without the volatility of Bitcoin or Ethereum.
          </p>
          <div className="mt-2 flex gap-4 text-xs">
            <span className="text-green-400">✓ Fiat-backed: safest (e.g. USDC, USDT)</span>
            <span className="text-amber-400">⚠ Crypto-backed: medium risk (e.g. DAI)</span>
            <span className="text-red-400">✗ Algorithmic: highest risk</span>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto scrollbar-thin rounded-xl border border-zinc-800">
        <table className="w-full" aria-label="Stablecoins table">
          <thead className="bg-zinc-900/80 border-b border-zinc-800">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">#</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Name</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                {mode === "beginner" ? "Backing Type" : "Mechanism"}
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                {mode === "beginner" ? "Total Supply" : "Circulating"}
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                24h Change
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">
                Share
              </th>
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
              : stablecoins?.map((coin, i) => {
                  const change24h = coin.circulatingPrevDay > 0
                    ? ((coin.circulating - coin.circulatingPrevDay) / coin.circulatingPrevDay) * 100
                    : null;
                  const share = totalSupply > 0 ? (coin.circulating / totalSupply) * 100 : 0;
                  const mech = MECH_LABELS[coin.pegMechanism] ?? { label: coin.pegMechanism, variant: "secondary" as const };

                  return (
                    <tr key={coin.id} className="hover:bg-zinc-800/30 transition-colors">
                      <td className="px-4 py-3 text-xs text-zinc-600">{i + 1}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div>
                            <p className="text-sm font-semibold text-zinc-200">{coin.symbol}</p>
                            <p className="text-xs text-zinc-600">{coin.name}</p>
                          </div>
                          {coin.pegMechanism === "algorithmic" && (
                            <AlertTriangle className="h-3.5 w-3.5 text-red-400" aria-label="High risk algorithmic stablecoin" />
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant={mech.variant} className="text-xs">{mech.label}</Badge>
                      </td>
                      <td className="px-4 py-3 tabular text-sm font-semibold text-zinc-200">
                        {formatCurrency(coin.circulating)}
                      </td>
                      <td className="px-4 py-3">
                        {change24h !== null ? (
                          <span className={change24h >= 0 ? "text-green-400 text-sm tabular" : "text-red-400 text-sm tabular"}>
                            {change24h >= 0 ? "+" : ""}{change24h.toFixed(2)}%
                          </span>
                        ) : (
                          <span className="text-zinc-600">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-20 overflow-hidden rounded-full bg-zinc-800">
                            <div
                              className="h-full rounded-full bg-brand-500 opacity-70"
                              style={{ width: `${Math.min(share * 3, 100)}%` }}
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
    </div>
  );
}
