"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type SectionLinkProps = Omit<React.ComponentProps<typeof Link>, "href"> & {
  href: `/#${string}`;
};

export default function SectionLink({ href, onClick, ...props }: SectionLinkProps) {
  const pathname = usePathname();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      pathname !== "/" ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }

    // Bypass Next's prefetched canonicalUrl + hash concatenation when already on "/".
    e.preventDefault();
    const id = href.slice(2);
    document.getElementById(id)?.scrollIntoView();
    if (window.location.hash !== `#${id}`) {
      window.history.pushState(null, "", `#${id}`);
    }
  };

  return <Link href={href} onClick={handleClick} {...props} />;
}
