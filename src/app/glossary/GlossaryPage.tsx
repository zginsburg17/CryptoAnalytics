"use client";

import { useState, useMemo } from "react";
import { BookOpen, Search, AlertTriangle, Star } from "lucide-react";
import { SearchBar } from "@/components/shared/SearchBar";
import { Card, CardContent } from "@/components/ui/card";
import { GLOSSARY, type GlossaryEntry } from "@/lib/glossary";
import { cn } from "@/lib/utils";

const CATEGORY_LABELS = {
  basic: { label: "Beginner", color: "text-green-400 border-green-500/30 bg-green-500/10" },
  advanced: { label: "Advanced", color: "text-amber-400 border-amber-500/30 bg-amber-500/10" },
  risk: { label: "Risk", color: "text-red-400 border-red-500/30 bg-red-500/10" },
};

function GlossaryCard({ entry }: { entry: GlossaryEntry }) {
  const [expanded, setExpanded] = useState(false);
  const cat = CATEGORY_LABELS[entry.category];

  return (
    <Card
      className={cn(
        "cursor-pointer transition-all hover:border-zinc-700",
        expanded ? "border-zinc-700 bg-zinc-900/80" : ""
      )}
      onClick={() => setExpanded(!expanded)}
      role="button"
      tabIndex={0}
      aria-expanded={expanded}
      onKeyDown={(e) => e.key === "Enter" && setExpanded(!expanded)}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-sm font-semibold text-zinc-100">{entry.term}</h3>
              {entry.abbr && (
                <span className="text-xs font-mono text-brand-400 bg-brand-500/10 px-1.5 py-0.5 rounded">
                  {entry.abbr}
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-zinc-400">{entry.oneLiner}</p>
          </div>
          <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium", cat.color)}>
            {cat.label}
          </span>
        </div>

        {expanded && (
          <div className="mt-3 space-y-2 border-t border-zinc-800 pt-3">
            <p className="text-sm text-zinc-300 leading-relaxed">{entry.fullExplanation}</p>
            {entry.analogy && (
              <div className="rounded-lg bg-zinc-800/60 px-3 py-2">
                <p className="text-xs font-medium text-zinc-400 mb-0.5">💡 Real-world analogy</p>
                <p className="text-xs text-zinc-400 italic">{entry.analogy}</p>
              </div>
            )}
            {entry.riskNote && (
              <div className="flex gap-2 rounded-lg bg-amber-500/10 border border-amber-500/20 px-3 py-2">
                <AlertTriangle className="h-3.5 w-3.5 mt-0.5 shrink-0 text-amber-400" aria-hidden />
                <p className="text-xs text-amber-300">{entry.riskNote}</p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function GlossaryPageClient() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "basic" | "advanced" | "risk">("all");

  const entries = useMemo(() => {
    const all = Object.values(GLOSSARY);
    return all
      .filter((e) => {
        if (filter !== "all" && e.category !== filter) return false;
        if (search) {
          const q = search.toLowerCase();
          return (
            e.term.toLowerCase().includes(q) ||
            (e.abbr?.toLowerCase().includes(q) ?? false) ||
            e.oneLiner.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => a.term.localeCompare(b.term));
  }, [search, filter]);

  const filterOptions: { value: typeof filter; label: string }[] = [
    { value: "all", label: "All Terms" },
    { value: "basic", label: "Beginner" },
    { value: "advanced", label: "Advanced" },
    { value: "risk", label: "Risk" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-brand-400" aria-hidden />
          <h1 className="text-2xl font-bold text-zinc-100">DeFi Glossary</h1>
        </div>
        <p className="mt-1 text-sm text-zinc-500">
          Plain-English explanations of every term you&apos;ll encounter in DeFi. Click any card to expand.
        </p>
      </div>

      {/* Quick start for beginners */}
      <div className="rounded-xl border border-brand-500/20 bg-brand-500/5 p-4">
        <p className="flex items-center gap-2 text-sm font-medium text-zinc-200">
          <Star className="h-4 w-4 text-brand-400" aria-hidden />
          Start here
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {["tvl", "apy", "dex", "stablecoin", "smartContract", "yieldFarming", "staking", "bridge"].map((key) => (
            <button
              key={key}
              onClick={() => setSearch(GLOSSARY[key]?.abbr ?? GLOSSARY[key]?.term ?? "")}
              className="rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-xs text-brand-300 hover:bg-brand-500/20 transition-colors"
            >
              {GLOSSARY[key]?.abbr ?? GLOSSARY[key]?.term}
            </button>
          ))}
        </div>
      </div>

      {/* Search + filters */}
      <div className="flex flex-wrap items-center gap-2">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search terms..."
          className="w-full sm:w-72"
        />
        <div className="flex gap-1" role="group" aria-label="Filter by category">
          {filterOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setFilter(opt.value)}
              aria-pressed={filter === opt.value}
              className={cn(
                "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                filter === opt.value
                  ? "bg-zinc-700 text-zinc-100"
                  : "text-zinc-500 hover:bg-zinc-800 hover:text-zinc-300"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <span className="text-xs text-zinc-600 ml-auto">{entries.length} terms</span>
      </div>

      {/* Grid */}
      {entries.length === 0 ? (
        <div className="rounded-xl border border-zinc-800 p-12 text-center">
          <Search className="mx-auto h-8 w-8 text-zinc-700" aria-hidden />
          <p className="mt-2 text-sm text-zinc-500">No terms found for &quot;{search}&quot;</p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {entries.map((entry) => (
            <GlossaryCard key={entry.term} entry={entry} />
          ))}
        </div>
      )}
    </div>
  );
}
