"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink, Share2, ShieldCheck, ShieldX } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { RiskBadge } from "@/components/shared/RiskBadge";
import { ProtocolLogo } from "@/components/shared/ProtocolLogo";
import { PercentageChange } from "@/components/shared/PercentageChange";
import { TvlAreaChart } from "@/components/charts/TvlAreaChart";
import { useProtocol } from "@/hooks/useProtocols";
import { formatCurrency } from "@/lib/utils";
import { useUserPreferences } from "@/store/userPreferences";
import { PROTOCOL_CATEGORIES } from "@/lib/constants";
import { computeProtocolRisk } from "@/lib/risk";

interface ProtocolDetailClientProps {
  slug: string;
}

export function ProtocolDetailClient({ slug }: ProtocolDetailClientProps) {
  const { protocol: raw, isLoading } = useProtocol(slug);
  const { mode } = useUserPreferences();

  if (isLoading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <Skeleton className="h-6 w-32" />
        <div className="flex items-center gap-4">
          <Skeleton className="h-14 w-14 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-8 w-48" />
            <Skeleton className="h-4 w-64" />
          </div>
        </div>
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!raw) {
    return (
      <div className="text-center py-20">
        <p className="text-zinc-500">Protocol not found.</p>
        <Link href="/protocols" className="mt-4 inline-flex text-brand-400 hover:underline">
          ← Back to protocols
        </Link>
      </div>
    );
  }

  // Extract TVL history from raw DeFi Llama response
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tvlHistory: { date: number; tvl: number }[] = (raw.tvl ?? []).map((d: any) => ({
    date: d.date,
    tvl: d.totalLiquidityUSD,
  }));

  const currentTvl = tvlHistory[tvlHistory.length - 1]?.tvl ?? 0;

  // Chain breakdown
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const chainBreakdown = Object.entries(raw.currentChainTvls ?? {}).map(([chain, tvl]: [string, any]) => ({
    chain,
    tvl: tvl as number,
    share: currentTvl > 0 ? ((tvl as number) / currentTvl) * 100 : 0,
  })).sort((a, b) => b.tvl - a.tvl);

  const auditCount = parseInt(raw.audits ?? "0") || 0;
  const riskLevel = computeProtocolRisk({
    auditCount,
    listedAtTimestamp: raw.listedAt ?? 0,
    category: raw.category ?? "",
    tvl: currentTvl,
    mcap: raw.mcap ?? null,
  });

  const categoryInfo = PROTOCOL_CATEGORIES[raw.category];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Back */}
      <Link href="/protocols" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-300 transition-colors">
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> All Protocols
      </Link>

      {/* Header */}
      <div className="flex flex-wrap items-start gap-4">
        <ProtocolLogo name={raw.name} logo={raw.logo} size={56} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold text-zinc-100">{raw.name}</h1>
            <RiskBadge level={riskLevel} />
            <Badge variant="secondary">
              {mode === "beginner" ? categoryInfo?.label ?? raw.category : raw.category}
            </Badge>
          </div>
          {raw.description && (
            <p className="mt-1 text-sm text-zinc-400 max-w-2xl">{raw.description}</p>
          )}
          {mode === "beginner" && categoryInfo?.description && (
            <p className="mt-1 text-xs text-zinc-600 italic">💡 {categoryInfo.description}</p>
          )}
          <div className="mt-2 flex flex-wrap gap-2">
            {raw.url && (
              <a href={raw.url} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-300">
                <ExternalLink className="h-3 w-3" aria-hidden /> Website
              </a>
            )}
            {raw.twitter && (
              <a href={`https://twitter.com/${raw.twitter}`} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-300">
                <Share2 className="h-3 w-3" aria-hidden /> @{raw.twitter}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Key stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: mode === "beginner" ? "Total Deposits" : "TVL", value: formatCurrency(currentTvl) },
          { label: "24h Change", value: <PercentageChange value={raw.change_1d} /> },
          { label: "7d Change", value: <PercentageChange value={raw.change_7d} /> },
          { label: "Security Audits", value: auditCount === 0
            ? <span className="flex items-center gap-1 text-red-400"><ShieldX className="h-4 w-4" />None</span>
            : <span className="flex items-center gap-1 text-green-400"><ShieldCheck className="h-4 w-4" />{auditCount}</span>
          },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <p className="text-xs text-zinc-500 uppercase tracking-wider">{stat.label}</p>
            <div className="mt-1 text-xl font-bold tabular text-zinc-100">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* TVL Chart */}
      <Card>
        <CardHeader>
          <CardTitle>{mode === "beginner" ? "Deposits Over Time" : "TVL History"}</CardTitle>
          <p className="text-xs text-zinc-500">
            {mode === "beginner"
              ? "How much money has been deposited in this protocol over time"
              : "Historical TVL"}
          </p>
        </CardHeader>
        <CardContent>
          <TvlAreaChart data={tvlHistory} height={260} />
        </CardContent>
      </Card>

      {/* Chain breakdown */}
      {chainBreakdown.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Chain Breakdown</CardTitle>
            <p className="text-xs text-zinc-500">
              {mode === "beginner"
                ? "Which blockchains hold this protocol's deposits"
                : "TVL distribution by chain"}
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {chainBreakdown.slice(0, 10).map((c) => (
                <div key={c.chain} className="flex items-center gap-3">
                  <span className="w-24 truncate text-xs text-zinc-400">{c.chain}</span>
                  <div className="flex-1 h-2 rounded-full bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-brand-500 opacity-70"
                      style={{ width: `${Math.min(c.share, 100)}%` }}
                      aria-hidden
                    />
                  </div>
                  <span className="tabular text-xs text-zinc-300 w-16 text-right">{formatCurrency(c.tvl)}</span>
                  <span className="tabular text-xs text-zinc-600 w-10 text-right">{c.share.toFixed(1)}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Chains supported */}
      {raw.chains?.length > 0 && (
        <div>
          <h2 className="mb-2 text-sm font-medium text-zinc-400">Available on</h2>
          <div className="flex flex-wrap gap-2">
            {raw.chains.map((c: string) => (
              <Badge key={c} variant="outline">{c}</Badge>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
