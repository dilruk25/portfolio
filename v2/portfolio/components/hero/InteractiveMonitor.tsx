"use client";

import * as React from "react";
import { Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

interface InteractiveMonitorProps {
  onOpenTerminal: () => void;
  className?: string;
}

export default function InteractiveMonitor({
  onOpenTerminal,
  className,
}: InteractiveMonitorProps) {
  return (
    <button
      type="button"
      onClick={onOpenTerminal}
      aria-label="Open interactive workspace terminal"
      className={cn(
        "group absolute cursor-pointer rounded-xl border border-transparent transition-all duration-300",
        "hover:border-ctp-teal/70 hover:shadow-[0_0_32px_-4px_var(--ctp-teal)]",
        "focus-visible:border-ctp-mauve focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ctp-mauve",
        className
      )}
    >
      <span className="sr-only">
        Click to launch Dilruk&apos;s interactive terminal
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-ctp-teal/40 bg-ctp-crust/95 px-2.5 py-0.5 font-mono text-[11px] font-medium text-ctp-teal shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5"
      >
        <Terminal className="size-3" />
        <span>click monitor</span>
      </span>
    </button>
  );
}
