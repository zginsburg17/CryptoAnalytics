"use client";

import useSWR from "swr";
import type { Chain } from "@/types/chain";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function useChains() {
  const { data, error, isLoading } = useSWR<Chain[]>("/api/chains", fetcher, {
    refreshInterval: 60_000,
    revalidateOnFocus: false,
    dedupingInterval: 30_000,
  });
  return { chains: data ?? [], isLoading, error };
}

export function useGlobalTvl() {
  const { data, error, isLoading } = useSWR<{ date: number; tvl: number }[]>(
    "/api/tvl",
    fetcher,
    { refreshInterval: 3_600_000, revalidateOnFocus: false }
  );
  return { tvlHistory: data ?? [], isLoading, error };
}
