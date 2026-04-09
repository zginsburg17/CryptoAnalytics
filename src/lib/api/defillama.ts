import { DEFILLAMA_BASE, DEFILLAMA_YIELDS, DEFILLAMA_STABLES } from "@/lib/constants";
import { computeProtocolRisk, computeYieldRisk } from "@/lib/risk";
import type { Protocol } from "@/types/protocol";
import type { Chain, GlobalTvlPoint } from "@/types/chain";
import type { YieldPool } from "@/types/yield";
import type { Stablecoin } from "@/types/stablecoin";

async function fetchJSON<T>(url: string, revalidate = 300): Promise<T> {
  const res = await fetch(url, { next: { revalidate } });
  if (!res.ok) throw new Error(`Fetch failed: ${url} (${res.status})`);
  return res.json() as Promise<T>;
}

// ─── Protocols ─────────────────────────────────────────────────────────────
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function fetchProtocols(): Promise<Protocol[]> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const raw: any[] = await fetchJSON(`${DEFILLAMA_BASE}/v2/protocols`, 300);
  return raw
    .filter((p) => p.tvl > 0)
    .map((p) => {
      const auditCount = parseInt(p.audits ?? "0") || 0;
      const riskLevel = computeProtocolRisk({
        auditCount,
        listedAtTimestamp: p.listedAt ?? 0,
        category: p.category ?? "",
        tvl: p.tvl ?? 0,
        mcap: p.mcap ?? null,
      });
      return {
        id: p.id,
        name: p.name,
        slug: p.slug,
        logo: p.logo,
        description: p.description ?? "",
        category: p.category ?? "Other",
        chains: p.chains ?? [],
        tvl: p.tvl ?? 0,
        tvlChange1h: p.change_1h ?? null,
        tvlChange1d: p.change_1d ?? null,
        tvlChange7d: p.change_7d ?? null,
        mcap: p.mcap ?? null,
        mcapToTvl: p.mcap && p.tvl ? p.mcap / p.tvl : null,
        audits: p.audits ?? "0",
        riskLevel,
        url: p.url ?? "",
        twitter: p.twitter ?? null,
        listedAt: p.listedAt ?? 0,
        forkedFrom: p.forkedFrom ?? [],
      } satisfies Protocol;
    })
    .sort((a, b) => b.tvl - a.tvl);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function fetchProtocolDetail(slug: string): Promise<Record<string, unknown>> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const raw = await fetchJSON<any>(`${DEFILLAMA_BASE}/protocol/${slug}`, 300);
  return raw;
}

// ─── Global TVL ─────────────────────────────────────────────────────────────
export async function fetchGlobalTvl(): Promise<GlobalTvlPoint[]> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const raw: any[] = await fetchJSON(`${DEFILLAMA_BASE}/v2/historicalChainTvl`, 3600);
  return raw.map((d) => ({ date: d.date, tvl: d.tvl }));
}

// ─── Chains ─────────────────────────────────────────────────────────────────
export async function fetchChains(): Promise<Chain[]> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const raw: any[] = await fetchJSON(`${DEFILLAMA_BASE}/v2/chains`, 300);
  return raw
    .filter((c) => c.tvl > 0)
    .map((c) => ({
      name: c.name,
      tvl: c.tvl ?? 0,
      tokenSymbol: c.tokenSymbol ?? "",
      cmcId: c.cmcId ?? null,
      geckoId: c.gecko_id ?? null,
      change1d: c.change_1d ?? null,
      change7d: c.change_7d ?? null,
    }))
    .sort((a, b) => b.tvl - a.tvl);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function fetchChainTvlHistory(chain: string): Promise<{ date: number; tvl: number }[]> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const raw: any[] = await fetchJSON(`${DEFILLAMA_BASE}/v2/historicalChainTvl/${chain}`, 3600);
  return raw.map((d) => ({ date: d.date, tvl: d.tvl }));
}

// ─── Yields ─────────────────────────────────────────────────────────────────
export async function fetchYields(): Promise<YieldPool[]> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const raw: { data: any[] } = await fetchJSON(`${DEFILLAMA_YIELDS}/pools`, 300);
  return (raw.data ?? [])
    .filter((p) => p.tvlUsd > 10000 && !p.outlier)
    .map((p) => {
      const riskLevel = computeYieldRisk({
        apy: p.apy ?? 0,
        tvlUsd: p.tvlUsd ?? 0,
        hasILRisk: p.ilRisk === "yes",
        sigma: p.sigma ?? null,
        exposure: p.exposure ?? "single",
        isStablecoin: p.stablecoin ?? false,
      });
      return {
        id: p.pool,
        protocol: p.project,
        chain: p.chain,
        symbol: p.symbol,
        tvlUsd: p.tvlUsd ?? 0,
        apy: p.apy ?? 0,
        apyBase: p.apyBase ?? null,
        apyReward: p.apyReward ?? null,
        apyChange7d: p.apyPct7D ?? null,
        apyMean30d: p.apyMean30d ?? null,
        isStablecoin: p.stablecoin ?? false,
        hasILRisk: p.ilRisk === "yes",
        exposure: p.exposure ?? "single",
        sigma: p.sigma ?? null,
        riskLevel,
        rewardTokens: p.rewardTokens ?? null,
        poolMeta: p.poolMeta ?? null,
      } satisfies YieldPool;
    })
    .sort((a, b) => b.apy - a.apy);
}

// ─── Stablecoins ─────────────────────────────────────────────────────────────
export async function fetchStablecoins(): Promise<Stablecoin[]> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const raw: { peggedAssets: any[] } = await fetchJSON(`${DEFILLAMA_STABLES}/stablecoins?includePrices=true`, 300);
  return (raw.peggedAssets ?? [])
    .map((s) => ({
      id: s.id,
      name: s.name,
      symbol: s.symbol,
      pegType: s.pegType ?? "peggedUSD",
      pegMechanism: s.pegMechanism ?? "fiat-backed",
      circulating: s.circulating?.peggedUSD ?? s.circulating?.peggedEUR ?? 0,
      circulatingPrevDay: s.circulatingPrevDay?.peggedUSD ?? s.circulatingPrevDay?.peggedEUR ?? 0,
      price: s.price ?? null,
      chains: s.chains ?? [],
    }))
    .sort((a, b) => b.circulating - a.circulating);
}
