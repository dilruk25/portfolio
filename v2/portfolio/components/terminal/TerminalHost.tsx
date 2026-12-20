"use client";

import * as React from "react";
import dynamic from "next/dynamic";

const TerminalWindow = dynamic(() => import("@/components/terminal/TerminalWindow"), {
  ssr: false,
});

export default function TerminalHost() {
  const [open, setOpen] = React.useState(false);
  const [hasOpened, setHasOpened] = React.useState(false);

  React.useEffect(() => {
    const onOpen = () => {
      setHasOpened(true);
      setOpen(true);
    };
    window.addEventListener("portfolio:open-terminal", onOpen);
    return () => {
      window.removeEventListener("portfolio:open-terminal", onOpen);
    };
  }, []);

  if (!hasOpened) return null;

  return <TerminalWindow open={open} onClose={() => setOpen(false)} />;
}
