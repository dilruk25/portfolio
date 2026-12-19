"use client";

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
        "group absolute cursor-pointer rounded-md border border-transparent transition-all duration-300",
        "hover:border-ctp-teal/65 hover:bg-ctp-teal/5 hover:shadow-[0_0_28px_-4px_var(--ctp-teal)]",
        "focus-visible:border-ctp-mauve focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ctp-mauve",
        className
      )}
    >
      <span className="sr-only">
        Click monitor to launch Dilruk&apos;s interactive terminal
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-3.5 right-2 hidden items-center gap-1.5 rounded-full bg-ctp-crust/90 px-2.5 py-0.5 font-mono text-[11px] font-medium text-ctp-teal opacity-85 shadow-sm backdrop-blur-sm transition-all duration-200 group-hover:-translate-y-0.5 group-hover:opacity-100 sm:inline-flex"
      >
        <Terminal className="size-3" />
        <span>open terminal</span>
      </span>
    </button>
  );
}
