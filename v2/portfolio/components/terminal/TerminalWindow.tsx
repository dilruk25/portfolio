"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Terminal, X } from "lucide-react";
import {
  ALLOWED_COMMANDS,
  executeTerminalCommand,
  getMatchingCommands,
} from "@/components/terminal/TerminalCommands";
import TerminalOutput, {
  type TerminalEntry,
} from "@/components/terminal/TerminalOutput";
import { Button } from "@/components/ui/button";

interface TerminalWindowProps {
  open: boolean;
  onClose: () => void;
}

const INITIAL_ENTRY: TerminalEntry = {
  id: 0,
  lines: [
    {
      text: "Welcome to Dilruk's workspace environment (safe simulated shell).",
      tone: "accent",
    },
    {
      text: 'Type "help" or tap a command below. Press Esc to return to the portfolio.',
      tone: "muted",
    },
  ],
};

export default function TerminalWindow({ open, onClose }: TerminalWindowProps) {
  const [entries, setEntries] = React.useState<TerminalEntry[]>([INITIAL_ENTRY]);
  const [input, setInput] = React.useState("");
  const [history, setHistory] = React.useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = React.useState<number>(-1);
  const nextIdRef = React.useRef(1);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries, open]);

  const runCommand = React.useCallback(
    (rawCommand: string) => {
      const result = executeTerminalCommand(rawCommand);
      const trimmed = rawCommand.trim();

      if (trimmed) {
        setHistory((prev) => [...prev, trimmed]);
      }
      setHistoryIdx(-1);
      setInput("");

      if (result.kind === "clear") {
        setEntries([INITIAL_ENTRY]);
        return;
      }
      if (result.kind === "exit") {
        onClose();
        return;
      }

      const id = nextIdRef.current++;
      setEntries((prev) => [
        ...prev,
        { id, promptCommand: trimmed, lines: result.lines },
      ]);
    },
    [onClose]
  );

  const matches = React.useMemo(() => getMatchingCommands(input), [input]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      if (matches.length >= 1 && input.trim().length > 0) {
        setInput(matches[0]);
      }
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx =
        historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx] ?? "");
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx === -1) return;
      if (historyIdx >= history.length - 1) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const nextIdx = historyIdx + 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx] ?? "");
      }
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Interactive developer workspace terminal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ctp-crust/80 p-2 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[min(86dvh,680px)] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-ctp-surface1 bg-ctp-mantle shadow-2xl"
          >
            {/* Window Title Bar */}
            <div className="flex items-center justify-between gap-2 border-b border-border bg-ctp-crust px-3.5 py-2.5 sm:px-4 sm:py-3">
              <div className="flex min-w-0 items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close terminal"
                  className="size-3 shrink-0 rounded-full bg-ctp-red transition-opacity hover:opacity-80"
                />
                <span className="size-3 shrink-0 rounded-full bg-ctp-yellow" aria-hidden="true" />
                <span className="size-3 shrink-0 rounded-full bg-ctp-green" aria-hidden="true" />
                <span className="ml-1.5 inline-flex min-w-0 items-center gap-1.5 truncate font-mono text-xs text-ctp-subtext1 sm:ml-2">
                  <Terminal className="size-3.5 shrink-0 text-ctp-teal" aria-hidden="true" />
                  <span className="truncate">dilruk@workspace: ~/portfolio</span>
                </span>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onClose}
                aria-label="Return to portfolio"
                className="h-auto shrink-0 rounded-md border-border bg-transparent px-2.5 py-1 font-mono text-xs text-ctp-subtext1 hover:bg-ctp-surface0 hover:text-ctp-text focus-visible:outline-2 focus-visible:outline-ctp-mauve dark:border-border dark:bg-transparent dark:hover:bg-ctp-surface0"
              >
                <X className="size-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Exit</span>
              </Button>
            </div>

            {/* Quick-Tap Command Chips (horizontally scrollable on mobile) */}
            <div className="flex flex-nowrap gap-1.5 overflow-x-auto border-b border-border/70 bg-ctp-base/60 px-3.5 py-2 sm:flex-wrap sm:px-4 sm:py-2.5">
              {ALLOWED_COMMANDS.map((cmd) => (
                <Button
                  key={cmd}
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={() => runCommand(cmd)}
                  className="h-auto shrink-0 rounded-md border-border bg-ctp-mantle px-2.5 py-1 font-mono text-xs text-ctp-subtext1 hover:border-ctp-teal/70 hover:bg-ctp-mantle hover:text-ctp-teal focus-visible:outline-2 focus-visible:outline-ctp-mauve dark:border-border dark:bg-ctp-mantle dark:hover:bg-ctp-mantle sm:py-0.5"
                >
                  {cmd}
                </Button>
              ))}
            </div>

            {/* Scrollable Output */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-3 py-3 sm:px-6 sm:py-4"
              onClick={() => inputRef.current?.focus()}
            >
              <TerminalOutput entries={entries} />
            </div>

            {/* Input Prompt */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runCommand(input);
              }}
              className="border-t border-border bg-ctp-crust px-3 py-2.5 sm:px-6 sm:py-3"
            >
              <div className="flex items-center gap-2 font-mono text-xs sm:text-sm">
                <label
                  htmlFor="workspace-terminal-input"
                  className="shrink-0 text-ctp-teal"
                >
                  <span className="hidden sm:inline">dilruk@workspace:</span>~$
                </label>
                <input
                  id="workspace-terminal-input"
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="type command (help, music)..."
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  className="min-w-0 flex-1 bg-transparent text-ctp-text placeholder:text-ctp-overlay0 focus:outline-none"
                />
                <Button
                  type="submit"
                  variant="secondary"
                  size="xs"
                  className="h-auto rounded-md bg-ctp-surface0 px-2.5 py-1 text-xs text-ctp-mauve hover:bg-ctp-surface1"
                >
                  Run
                </Button>
              </div>
              {input.trim().length > 0 && matches.length > 0 && matches[0] !== input.trim().toLowerCase() && (
                <p className="mt-1 font-mono text-[11px] text-ctp-subtext0">
                  Tab suggestion: <span className="text-ctp-teal">{matches[0]}</span>
                </p>
              )}
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
