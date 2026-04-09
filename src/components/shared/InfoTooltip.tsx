"use client";

import { HelpCircle } from "lucide-react";
import { Tooltip } from "@/components/ui/tooltip";
import { GLOSSARY } from "@/lib/glossary";
import { cn } from "@/lib/utils";

interface InfoTooltipProps {
  term?: string;
  customText?: string;
  children?: React.ReactNode;
  className?: string;
  iconClassName?: string;
}

export function InfoTooltip({ term, customText, children, className, iconClassName }: InfoTooltipProps) {
  const entry = term ? GLOSSARY[term] : null;
  const content = customText ?? entry?.oneLiner ?? "No description available.";

  return (
    <Tooltip
      content={
        <div className="space-y-1">
          {entry && (
            <p className="font-semibold text-zinc-100">
              {entry.abbr ? `${entry.abbr} — ${entry.term}` : entry.term}
            </p>
          )}
          <p className="text-zinc-300">{content}</p>
          {entry?.analogy && (
            <p className="text-zinc-400 text-[10px] italic">💡 {entry.analogy}</p>
          )}
        </div>
      }
      className={cn("w-72", className)}
    >
      {children ?? (
        <button
          type="button"
          aria-label="More information"
          className={cn(
            "ml-1 inline-flex h-3.5 w-3.5 items-center justify-center rounded-full text-zinc-500 hover:text-zinc-300 transition-colors focus:outline-none focus:ring-1 focus:ring-brand-500",
            iconClassName
          )}
        >
          <HelpCircle className="h-3.5 w-3.5" aria-hidden />
        </button>
      )}
    </Tooltip>
  );
}

interface GlossaryTooltipProps {
  term: string;
  glossaryKey: string;
  className?: string;
}

export function GlossaryTooltip({ term, glossaryKey, className }: GlossaryTooltipProps) {
  const entry = GLOSSARY[glossaryKey];
  if (!entry) return <span className={className}>{term}</span>;

  return (
    <Tooltip
      content={
        <div className="space-y-1">
          <p className="font-semibold text-zinc-100">{entry.term}</p>
          <p className="text-zinc-300">{entry.oneLiner}</p>
          {entry.analogy && <p className="text-zinc-400 text-[10px] italic">💡 {entry.analogy}</p>}
        </div>
      }
    >
      <span
        className={cn(
          "cursor-help underline decoration-dotted decoration-zinc-500 underline-offset-2 hover:decoration-zinc-300",
          className
        )}
      >
        {term}
      </span>
    </Tooltip>
  );
}
