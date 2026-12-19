"use client";

import { ExternalLink } from "lucide-react";
import type { TerminalLine } from "@/components/terminal/TerminalCommands";
import { cn } from "@/lib/utils";

export interface TerminalEntry {
  id: number;
  promptCommand?: string;
  lines: TerminalLine[];
}

interface TerminalOutputProps {
  entries: TerminalEntry[];
}

const TONE_CLASS: Record<NonNullable<TerminalLine["tone"]>, string> = {
  default: "text-ctp-text",
  accent: "text-ctp-mauve font-semibold",
  muted: "text-ctp-subtext0",
  success: "text-ctp-teal",
  warn: "text-ctp-peach",
};

export default function TerminalOutput({ entries }: TerminalOutputProps) {
  return (
    <div className="space-y-4 overflow-x-hidden font-mono text-xs leading-relaxed sm:text-sm">
      {entries.map((entry) => (
        <div key={entry.id} className="space-y-1">
          {entry.promptCommand !== undefined && (
            <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5 text-ctp-subtext1">
              <span className="shrink-0 text-ctp-teal">dilruk@workspace:~$</span>
              <span className="break-all text-ctp-text">{entry.promptCommand}</span>
            </div>
          )}
          <div className="space-y-0.5 pl-0.5">
            {entry.lines.map((line, idx) => (
              <div
                key={idx}
                className={cn(
                  "break-words whitespace-pre-wrap",
                  TONE_CLASS[line.tone ?? "default"]
                )}
              >
                {line.href ? (
                  <a
                    href={line.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex max-w-full flex-wrap items-center gap-1 break-all underline decoration-ctp-teal/50 underline-offset-4 hover:text-ctp-teal sm:break-words"
                  >
                    <span>{line.text}</span>
                    <ExternalLink className="size-3 shrink-0" aria-hidden="true" />
                  </a>
                ) : (
                  line.text
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
