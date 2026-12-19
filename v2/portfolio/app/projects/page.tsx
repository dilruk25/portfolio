"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ProjectsPage() {
  const router = useRouter();

  React.useEffect(() => {
    router.replace("/#projects");
  }, [router]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center font-mono text-sm text-ctp-subtext1">
      <p>
        Redirecting to{" "}
        <Link href="/#projects" className="text-ctp-teal underline">
          projects
        </Link>
        ...
      </p>
    </div>
  );
}
