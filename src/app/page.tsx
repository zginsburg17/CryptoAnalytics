import type { Metadata } from "next";
import { GlobalMetricsBar } from "@/components/dashboard/GlobalMetricsBar";
import { TvlChartCard } from "@/components/dashboard/TvlChartCard";
import { TopProtocolsCard } from "@/components/dashboard/TopProtocolsCard";
import { TopChainsCard } from "@/components/dashboard/TopChainsCard";
import { TopYieldsCard } from "@/components/dashboard/TopYieldsCard";

export const metadata: Metadata = {
  title: "Dashboard — DeFi Overview",
  description: "Track total value locked, top protocols, chains, and yields across DeFi.",
};

export default function Home() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero */}
      <div>
        <h1 className="text-2xl font-bold text-zinc-100">DeFi at a Glance</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Real-time overview of decentralized finance — explained in plain English.
        </p>
      </div>

      {/* KPI strip */}
      <GlobalMetricsBar />

      {/* TVL Chart */}
      <TvlChartCard />

      {/* Bottom 3-col grid */}
      <div className="grid gap-4 lg:grid-cols-3">
        <TopProtocolsCard />
        <TopChainsCard />
        <TopYieldsCard />
      </div>
    </div>
  );
}
