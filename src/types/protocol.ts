export type RiskLevel = "low" | "medium" | "high" | "unknown";

export interface Protocol {
  id: string;
  name: string;
  slug: string;
  logo: string;
  description: string;
  category: string;
  chains: string[];
  tvl: number;
  tvlChange1h: number | null;
  tvlChange1d: number | null;
  tvlChange7d: number | null;
  mcap: number | null;
  mcapToTvl: number | null;
  audits: string;
  riskLevel: RiskLevel;
  url: string;
  twitter: string | null;
  listedAt: number;
  forkedFrom: string[];
}

export interface ProtocolDetail extends Protocol {
  methodology: string;
  chainBreakdown: Array<{ chain: string; tvl: number; share: number }>;
  tvlHistory: Array<{ date: string; tvl: number }>;
  tokenBreakdown?: Record<string, number>;
}

export interface ProtocolFilters {
  search?: string;
  category?: string;
  chain?: string;
  minTvl?: number;
  maxTvl?: number;
  riskLevel?: RiskLevel;
}
