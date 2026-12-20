"use client";

import * as React from "react";
import { Menu, Terminal, X } from "lucide-react";
import SectionLink from "@/components/SectionLink";
import ThemeToggle from "@/components/theme/ThemeToggle";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { href: "/#workspace", label: "Workspace" },
  { href: "/#progression", label: "Progression" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#education", label: "Education" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
] as const;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const openTerminal = () => {
    setMobileOpen(false);
    window.dispatchEvent(new CustomEvent("portfolio:open-terminal"));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-ctp-base/85 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-6 sm:py-3 lg:px-8"
      >
        <SectionLink
          href="/#workspace"
          aria-label="d8l25 home"
          className="inline-flex items-center gap-1.5 font-mono text-sm font-bold tracking-tight text-ctp-text transition-colors hover:text-ctp-mauve"
        >
          <span className="text-ctp-mauve">/</span>
          <span>d8l25</span>
        </SectionLink>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-5 lg:flex">
          {NAV_LINKS.map((item) => (
            <li key={item.href}>
              <SectionLink
                href={item.href}
                className="text-xs font-medium text-ctp-subtext1 transition-colors hover:text-ctp-teal"
              >
                {item.label}
              </SectionLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={openTerminal}
            aria-label="Open interactive terminal"
            className="h-auto rounded-full border-border bg-ctp-mantle px-2.5 py-1.5 font-mono text-xs text-ctp-teal hover:border-ctp-teal/70 hover:bg-ctp-mantle hover:text-ctp-teal sm:px-3 sm:py-1 dark:border-border dark:bg-ctp-mantle dark:hover:bg-ctp-mantle"
          >
            <Terminal className="size-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Terminal</span>
          </Button>

          <ThemeToggle />

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="border-border bg-ctp-mantle text-ctp-text hover:bg-ctp-mantle lg:hidden dark:border-border dark:bg-ctp-mantle dark:hover:bg-ctp-mantle"
          >
            {mobileOpen ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
          </Button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-border/80 bg-ctp-mantle px-4 py-3 lg:hidden">
          <ul className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <SectionLink
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm text-ctp-subtext1 transition-colors hover:bg-ctp-surface0 hover:text-ctp-text"
                >
                  {item.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
