"use client";

import * as React from "react";
import TerminalWindow from "@/components/terminal/TerminalWindow";

export default function TerminalHost() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("portfolio:open-terminal", onOpen);
    return () => {
      window.removeEventListener("portfolio:open-terminal", onOpen);
    };
  }, []);

  return <TerminalWindow open={open} onClose={() => setOpen(false)} />;
}
