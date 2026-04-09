"use client";

import useSWR from "swr";
import { useMemo } from "react";
import type { YieldPool, YieldFilters } from "@/types/yield";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function useYields(filters?: YieldFilters) {
  const { data, error, isLoading } = useSWR<YieldPool[]>("/api/yields", fetcher, {
    refreshInterval: 60_000,
    revalidateOnFocus: false,
    dedupingInterval: 30_000,
  });

  const filtered = useMemo(() => {
    if (!data) return [];
    let result = data;

    if (filters?.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (p) => p.symbol.toLowerCase().includes(q) || p.protocol.toLowerCase().includes(q)
      );
    }
    if (filters?.chain) {
      result = result.filter((p) => p.chain === filters.chain);
    }
    if (filters?.minApy !== undefined) {
      result = result.filter((p) => p.apy >= filters.minApy!);
    }
    if (filters?.maxApy !== undefined) {
      result = result.filter((p) => p.apy <= filters.maxApy!);
    }
    if (filters?.riskLevel) {
      result = result.filter((p) => p.riskLevel === filters.riskLevel);
    }
    if (filters?.stablecoinOnly) {
      result = result.filter((p) => p.isStablecoin);
    }
    if (filters?.noILOnly) {
      result = result.filter((p) => !p.hasILRisk);
    }
    return result;
  }, [data, filters]);

  return { pools: filtered, total: data?.length ?? 0, isLoading, error };
}
