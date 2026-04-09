"use client";

import { SearchBar } from "@/components/shared/SearchBar";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";
import { PROTOCOL_CATEGORIES } from "@/lib/constants";
import type { ProtocolFilters } from "@/types/protocol";
import type { RiskLevel } from "@/types/protocol";
import { useUserPreferences } from "@/store/userPreferences";

interface ProtocolFiltersBarProps {
  filters: ProtocolFilters;
  onChange: (f: ProtocolFilters) => void;
  chains: string[];
}

export function ProtocolFiltersBar({ filters, onChange, chains }: ProtocolFiltersBarProps) {
  const { mode } = useUserPreferences();

  const categoryOptions = [
    { value: "", label: "All Categories" },
    ...Object.entries(PROTOCOL_CATEGORIES).map(([key, { label }]) => ({
      value: key,
      label: mode === "beginner" ? label : key,
    })),
  ];

  const chainOptions = [
    { value: "", label: "All Chains" },
    ...chains.map((c) => ({ value: c, label: c })),
  ];

  const riskOptions = [
    { value: "", label: "All Risk Levels" },
    { value: "low", label: "Low Risk" },
    { value: "medium", label: "Medium Risk" },
    { value: "high", label: "High Risk" },
  ];

  const hasFilters = !!(filters.search || filters.category || filters.chain || filters.riskLevel);

  return (
    <div className="flex flex-wrap gap-2 items-end">
      <SearchBar
        value={filters.search ?? ""}
        onChange={(v) => onChange({ ...filters, search: v })}
        placeholder="Search protocols..."
        className="w-full sm:w-64"
      />
      <Select
        value={filters.category ?? ""}
        onChange={(e) => onChange({ ...filters, category: e.target.value || undefined })}
        options={categoryOptions}
        className="w-full sm:w-52"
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
        className="w-full sm:w-40"
      />
      {hasFilters && (
        <Button variant="ghost" size="sm" onClick={() => onChange({})} className="gap-1">
          <RotateCcw className="h-3 w-3" aria-hidden /> Reset
        </Button>
      )}
    </div>
  );
}
