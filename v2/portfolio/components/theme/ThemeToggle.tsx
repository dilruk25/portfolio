"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme, type ThemeMode } from "@/components/theme/ThemeProvider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const OPTIONS: { value: ThemeMode; label: string; icon: typeof Monitor }[] = [
  { value: "system", label: "System", icon: Monitor },
  { value: "light", label: "Latte", icon: Sun },
  { value: "dark", label: "Mocha", icon: Moon },
];

export default function ThemeToggle() {
  const { mode, setMode } = useTheme();

  return (
    <div
      role="group"
      aria-label="Theme mode"
      className="inline-flex items-center rounded-full border border-border bg-ctp-mantle/80 p-0.5 backdrop-blur-sm"
    >
      {OPTIONS.map(({ value, label, icon: Icon }) => {
        const active = mode === value;
        return (
          <Button
            key={value}
            type="button"
            variant="ghost"
            size="xs"
            onClick={() => setMode(value)}
            aria-pressed={active}
            aria-label={`Use ${label} theme`}
            title={`${label} theme`}
            className={cn(
              "h-auto gap-1 rounded-full px-1.5 py-1 text-xs font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ctp-mauve sm:px-2",
              active
                ? "bg-ctp-surface0 text-ctp-mauve shadow-xs hover:bg-ctp-surface0 hover:text-ctp-mauve dark:hover:bg-ctp-surface0"
                : "text-ctp-subtext0 hover:bg-transparent hover:text-ctp-text dark:hover:bg-transparent"
            )}
          >
            <Icon className="size-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{label}</span>
          </Button>
        );
      })}
    </div>
  );
}
