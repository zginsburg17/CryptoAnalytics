"use client";

import useSWR from "swr";
import { useMemo } from "react";
import type { Protocol, ProtocolFilters } from "@/types/protocol";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function useProtocols(filters?: ProtocolFilters) {
  const { data, error, isLoading } = useSWR<Protocol[]>("/api/protocols", fetcher, {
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
        (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      );
    }
    if (filters?.category) {
      result = result.filter((p) => p.category === filters.category);
    }
    if (filters?.chain) {
      result = result.filter((p) => p.chains.includes(filters.chain!));
    }
    if (filters?.minTvl !== undefined) {
      result = result.filter((p) => p.tvl >= filters.minTvl!);
    }
    if (filters?.riskLevel) {
      result = result.filter((p) => p.riskLevel === filters.riskLevel);
    }
    return result;
  }, [data, filters]);

  return { protocols: filtered, total: data?.length ?? 0, isLoading, error };
}

export function useProtocol(slug: string) {
  const { data, error, isLoading } = useSWR(
    slug ? `/api/protocols/${slug}` : null,
    fetcher,
    { refreshInterval: 60_000, revalidateOnFocus: false }
  );
  return { protocol: data, isLoading, error };
}
