"use client";

import { useState, useMemo } from "react";
import { Layers } from "lucide-react";
import { ProtocolsTable } from "@/components/protocols/ProtocolsTable";
import { ProtocolFiltersBar } from "@/components/protocols/ProtocolFilters";
import { useProtocols } from "@/hooks/useProtocols";
import { useUserPreferences } from "@/store/userPreferences";
import type { ProtocolFilters } from "@/types/protocol";

export function ProtocolsPageClient() {
  const { mode } = useUserPreferences();
  const [filters, setFilters] = useState<ProtocolFilters>({});
  const { protocols, total, isLoading } = useProtocols(filters);

  const { protocols: allProtocols } = useProtocols({});
  const chains = useMemo(
    () => Array.from(new Set(allProtocols.flatMap((p) => p.chains))).sort(),
    [allProtocols]
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-brand-400" aria-hidden />
          <h1 className="text-2xl font-bold text-zinc-100">
            {mode === "beginner" ? "DeFi Apps" : "DeFi Protocols"}
          </h1>
        </div>
        <p className="mt-1 text-sm text-zinc-500">
          {mode === "beginner"
            ? "All the DeFi apps tracking money, sorted by how much is deposited"
            : `${total.toLocaleString()} protocols ranked by TVL`}
        </p>
      </div>

      <ProtocolFiltersBar filters={filters} onChange={setFilters} chains={chains} />

      {!isLoading && (
        <p className="text-xs text-zinc-600">
          Showing <span className="text-zinc-400 font-medium">{protocols.length.toLocaleString()}</span> of{" "}
          {total.toLocaleString()} protocols
        </p>
      )}

      <ProtocolsTable protocols={protocols} isLoading={isLoading} />
    </div>
  );
}
