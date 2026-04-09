"use client";

import { useUserPreferences, type UserMode } from "@/store/userPreferences";
import { cn } from "@/lib/utils";
import { GraduationCap, Zap } from "lucide-react";

export function ModeToggle() {
  const { mode, setMode } = useUserPreferences();

  const options: { value: UserMode; label: string; icon: typeof GraduationCap }[] = [
    { value: "beginner", label: "Simple", icon: GraduationCap },
    { value: "advanced", label: "Pro", icon: Zap },
  ];

  return (
    <div className="flex items-center gap-1 rounded-full bg-zinc-800 p-0.5" role="group" aria-label="Display mode">
      {options.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          onClick={() => setMode(value)}
          aria-pressed={mode === value}
          className={cn(
            "flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all",
            mode === value
              ? "bg-brand-500 text-white shadow-sm"
              : "text-zinc-500 hover:text-zinc-300"
          )}
        >
          <Icon className="h-3 w-3" aria-hidden />
          {label}
        </button>
      ))}
    </div>
  );
}
