"use client";

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs } from "@/components/ui/tabs";
import { TvlAreaChart } from "@/components/charts/TvlAreaChart";
import { GlossaryTooltip } from "@/components/shared/InfoTooltip";
import { useGlobalTvl } from "@/hooks/useChains";

const RANGE_OPTIONS = [
  { value: "30", label: "1M" },
  { value: "90", label: "3M" },
  { value: "365", label: "1Y" },
  { value: "9999", label: "All" },
];

export function TvlChartCard() {
  const { tvlHistory, isLoading } = useGlobalTvl();
  const [range, setRange] = useState("365");

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>
              <GlossaryTooltip term="Total Value Locked" glossaryKey="tvl" /> Over Time
            </CardTitle>
            <p className="mt-1 text-xs text-zinc-500">
              How much money is deposited into DeFi across all blockchains
            </p>
          </div>
          <Tabs
            tabs={RANGE_OPTIONS}
            value={range}
            onChange={setRange}
            className="w-auto"
          />
        </div>
      </CardHeader>
      <CardContent>
        <TvlAreaChart
          data={tvlHistory}
          isLoading={isLoading}
          days={parseInt(range)}
          height={240}
        />
      </CardContent>
    </Card>
  );
}
