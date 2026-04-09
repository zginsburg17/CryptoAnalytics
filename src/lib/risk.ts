import type { RiskLevel } from "@/types/protocol";

export function computeProtocolRisk(params: {
  auditCount: number;
  listedAtTimestamp: number;
  category: string;
  tvl: number;
  mcap: number | null;
}): RiskLevel {
  let score = 0;

  if (params.auditCount === 0) score += 2;

  const ageMs = Date.now() - params.listedAtTimestamp * 1000;
  const ageDays = ageMs / 86400000;
  if (ageDays < 180) score += 2;
  else if (ageDays < 365) score += 1;

  const highRiskCategories = ["Algo-Stables", "Algorithmic", "Unknown"];
  if (highRiskCategories.includes(params.category)) score += 3;

  if (params.mcap !== null && params.tvl > 0) {
    const ratio = params.mcap / params.tvl;
    if (ratio < 0.05) score += 1;
  }

  if (params.tvl < 1_000_000) score += 1;

  return riskScore(score);
}

export function computeYieldRisk(params: {
  apy: number;
  tvlUsd: number;
  hasILRisk: boolean;
  sigma: number | null;
  exposure: "single" | "multi";
  isStablecoin: boolean;
}): RiskLevel {
  let score = 0;

  if (params.apy > 200) score += 3;
  else if (params.apy > 50) score += 2;
  else if (params.apy > 20) score += 1;

  if (params.sigma !== null && params.sigma > 50) score += 2;

  if (params.hasILRisk) score += 2;

  if (params.tvlUsd < 100_000) score += 2;
  else if (params.tvlUsd < 1_000_000) score += 1;

  if (params.exposure === "multi" && !params.isStablecoin) score += 1;

  return riskScore(score);
}

function riskScore(score: number): RiskLevel {
  if (score <= 2) return "low";
  if (score <= 4) return "medium";
  return "high";
}

export const RISK_LABELS: Record<RiskLevel, string> = {
  low: "Low Risk",
  medium: "Medium Risk",
  high: "High Risk",
  unknown: "Unknown Risk",
};

export const RISK_DESCRIPTIONS: Record<RiskLevel, string> = {
  low: "This protocol has audits, has been around for a while, and holds significant value. It's relatively safer, but no DeFi protocol is risk-free.",
  medium: "This protocol has some risk factors — it may be newer, partially audited, or use more complex mechanisms. Do your own research.",
  high: "This protocol has significant risk factors — it may be unaudited, very new, offer unsustainably high yields, or use algorithmic mechanisms that have historically failed.",
  unknown: "Not enough information to assess the risk of this protocol.",
};
