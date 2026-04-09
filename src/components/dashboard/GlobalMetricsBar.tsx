"use client";

import { TrendingUp, Layers, Coins, Activity } from "lucide-react";
import { MetricCard } from "@/components/shared/MetricCard";
import { useProtocols } from "@/hooks/useProtocols";
import { useChains, useGlobalTvl } from "@/hooks/useChains";
import { formatCurrency } from "@/lib/utils";
import { useUserPreferences } from "@/store/userPreferences";

export function GlobalMetricsBar() {
  const { protocols, isLoading: pLoading } = useProtocols();
  const { chains, isLoading: cLoading } = useChains();
  const { tvlHistory } = useGlobalTvl();
  const { mode } = useUserPreferences();

  const totalTvl = protocols.reduce((s, p) => s + p.tvl, 0);
  const latest = tvlHistory[tvlHistory.length - 1]?.tvl ?? 0;
  const prev = tvlHistory[tvlHistory.length - 2]?.tvl ?? 0;
  const change1d = prev > 0 ? ((latest - prev) / prev) * 100 : null;

  const isBeginner = mode === "beginner";

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <MetricCard
        label={isBeginner ? "Total Locked Value" : "Total TVL"}
        value={formatCurrency(totalTvl)}
        subValue={isBeginner ? "Money deposited across all DeFi" : undefined}
        change={change1d}
        tooltipTerm="tvl"
        icon={TrendingUp}
        isLoading={pLoading}
      />
      <MetricCard
        label={isBeginner ? "Blockchains Tracked" : "Active Chains"}
        value={chains.length.toString()}
        subValue={isBeginner ? "Different blockchain networks" : undefined}
        tooltipText="The number of blockchain networks where DeFi is active"
        icon={Activity}
        iconColor="text-purple-400"
        isLoading={cLoading}
      />
      <MetricCard
        label={isBeginner ? "Protocols Tracked" : "Protocols"}
        value={protocols.length.toString()}
        subValue={isBeginner ? "DeFi apps with deposited funds" : undefined}
        tooltipText="The total number of DeFi protocols with locked value"
        icon={Layers}
        iconColor="text-green-400"
        isLoading={pLoading}
      />
      <MetricCard
        label={isBeginner ? "Biggest Chain" : "Top Chain TVL"}
        value={chains[0] ? formatCurrency(chains[0].tvl) : "—"}
        subValue={chains[0]?.name}
        tooltipText={`${chains[0]?.name ?? "The top chain"} holds the most value of any single blockchain`}
        icon={Coins}
        iconColor="text-amber-400"
        isLoading={cLoading}
      />
    </div>
  );
}
