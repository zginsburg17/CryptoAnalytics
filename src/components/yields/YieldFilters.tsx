"use client";

import { SearchBar } from "@/components/shared/SearchBar";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { YieldFilters } from "@/types/yield";
import type { RiskLevel } from "@/types/protocol";
import { RotateCcw } from "lucide-react";

interface YieldFiltersProps {
  filters: YieldFilters;
  onChange: (f: YieldFilters) => void;
  chains: string[];
}

export function YieldFiltersBar({ filters, onChange, chains }: YieldFiltersProps) {
  const riskOptions: { value: string; label: string }[] = [
    { value: "", label: "All Risk Levels" },
    { value: "low", label: "Low Risk Only" },
    { value: "medium", label: "Medium Risk" },
    { value: "high", label: "High Risk (careful!)" },
  ];

  const chainOptions = [
    { value: "", label: "All Chains" },
    ...chains.map((c) => ({ value: c, label: c })),
  ];

  const hasFilters = !!(filters.search || filters.chain || filters.riskLevel || filters.minApy || filters.stablecoinOnly || filters.noILOnly);

  return (
    <div className="flex flex-wrap gap-2 items-end">
      <SearchBar
        value={filters.search ?? ""}
        onChange={(v) => onChange({ ...filters, search: v })}
        placeholder="Search token or protocol..."
        className="w-full sm:w-64"
      />
      <Select
        value={filters.chain ?? ""}
        onChange={(e) => onChange({ ...filters, chain: e.target.value || undefined })}
        options={chainOptions}
        className="w-full sm:w-40"
      />
      <Select
        value={filters.riskLevel ?? ""}
        onChange={(e) => onChange({ ...filters, riskLevel: (e.target.value as RiskLevel) || undefined })}
        options={riskOptions}
        className="w-full sm:w-44"
      />
      <div className="flex items-center gap-1">
        <label className="text-xs text-zinc-500 whitespace-nowrap">Min APY</label>
        <Input
          type="number"
          value={filters.minApy ?? ""}
          onChange={(e) => onChange({ ...filters, minApy: e.target.value ? Number(e.target.value) : undefined })}
          placeholder="0%"
          className="w-20"
          min={0}
        />
      </div>
      <Button
        variant={filters.stablecoinOnly ? "default" : "outline"}
        size="sm"
        onClick={() => onChange({ ...filters, stablecoinOnly: !filters.stablecoinOnly })}
      >
        Stablecoins only
      </Button>
      <Button
        variant={filters.noILOnly ? "default" : "outline"}
        size="sm"
        onClick={() => onChange({ ...filters, noILOnly: !filters.noILOnly })}
      >
        No IL risk
      </Button>
      {hasFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onChange({})}
          className="gap-1"
        >
          <RotateCcw className="h-3 w-3" aria-hidden /> Reset
        </Button>
      )}
    </div>
  );
}
