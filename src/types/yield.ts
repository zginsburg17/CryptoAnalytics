import type { RiskLevel } from "./protocol";

export interface YieldPool {
  id: string;
  protocol: string;
  chain: string;
  symbol: string;
  tvlUsd: number;
  apy: number;
  apyBase: number | null;
  apyReward: number | null;
  apyChange7d: number | null;
  apyMean30d: number | null;
  isStablecoin: boolean;
  hasILRisk: boolean;
  exposure: "single" | "multi";
  sigma: number | null;
  riskLevel: RiskLevel;
  rewardTokens: string[] | null;
  poolMeta: string | null;
}

export interface YieldFilters {
  search?: string;
  chain?: string;
  minApy?: number;
  maxApy?: number;
  riskLevel?: RiskLevel;
  stablecoinOnly?: boolean;
  noILOnly?: boolean;
}
