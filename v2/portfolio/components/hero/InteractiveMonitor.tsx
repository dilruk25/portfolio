"use client";

import { Terminal } from "lucide-react";
import { cn } from "@/lib/utils";

interface InteractiveMonitorProps {
  onOpenTerminal: () => void;
  className?: string;
}

export default function InteractiveMonitor({ onOpenTerminal, className }: InteractiveMonitorProps) {
  return (
    <button
      type="button"
      onClick={onOpenTerminal}
      aria-label="Open interactive workspace terminal"
      className={cn(
        "group absolute cursor-pointer transition-all duration-300",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ctp-mauve",
        className
      )}
    >
      <span className="sr-only">Click monitor to launch Dilruk&apos;s interactive terminal</span>
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      >
        {/* Perspective bezel outlines tuned to Latte (left) and Mocha (right) monitors */}
        <polygon
          points="0,0 93.5,8.2 100,77.9 7.5,100"
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
          className="fill-transparent stroke-transparent stroke-[2.5] transition-all duration-300 group-hover:fill-ctp-teal/10 group-hover:stroke-ctp-teal/80 group-hover:drop-shadow-[0_0_8px_var(--ctp-teal)] group-focus-visible:stroke-ctp-mauve dark:hidden"
        />
        <polygon
          points="5.6,5.1 100,0 94.0,100 0,81.6"
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
          className="hidden fill-transparent stroke-transparent stroke-[2.5] transition-all duration-300 group-hover:fill-ctp-teal/10 group-hover:stroke-ctp-teal/80 group-hover:drop-shadow-[0_0_8px_var(--ctp-teal)] group-focus-visible:stroke-ctp-mauve dark:block"
        />
      </svg>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-3 right-2 hidden items-center gap-1.5 rounded-full bg-ctp-crust/90 px-2.5 py-0.5 font-mono text-[11px] font-medium text-ctp-teal opacity-85 shadow-sm backdrop-blur-sm transition-all duration-200 group-hover:-translate-y-0.5 group-hover:opacity-100 sm:inline-flex"
      >
        <Terminal className="size-3" />
        <span>open terminal</span>
      </span>
    </button>
  );
}
