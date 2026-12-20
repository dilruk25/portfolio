import { ArrowUp } from "lucide-react";
import SectionLink from "@/components/SectionLink";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-ctp-crust/80">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-2 px-4 py-5 text-xs text-ctp-subtext0 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-6 lg:px-8">
        <p className="font-mono">
          <span className="text-ctp-mauve">/</span> Dilruk Jayasinghe · Catppuccin Mocha &amp; Latte
          lover
        </p>
        <SectionLink
          href="/#workspace"
          className="inline-flex items-center gap-1 font-mono text-ctp-subtext1 transition-colors hover:text-ctp-teal"
        >
          <span>Back to workspace</span>
          <ArrowUp className="size-3.5" aria-hidden="true" />
        </SectionLink>
      </div>
    </footer>
  );
}
