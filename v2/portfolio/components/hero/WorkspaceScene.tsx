"use client";

import * as React from "react";
import Image from "next/image";
import InteractiveMonitor from "@/components/hero/InteractiveMonitor";

interface WorkspaceSceneProps {
  onOpenTerminal: () => void;
}

const RAIN_STREAKS = [
  { x: 18, y: 12, dur: "1.3s", delay: "0s" },
  { x: 46, y: 26, dur: "1.55s", delay: "0.35s" },
  { x: 78, y: 8, dur: "1.25s", delay: "0.7s" },
  { x: 112, y: 34, dur: "1.45s", delay: "0.15s" },
  { x: 146, y: 18, dur: "1.6s", delay: "0.95s" },
  { x: 182, y: 42, dur: "1.35s", delay: "0.45s" },
  { x: 216, y: 14, dur: "1.5s", delay: "0.2s" },
  { x: 254, y: 30, dur: "1.4s", delay: "0.85s" },
  { x: 292, y: 10, dur: "1.65s", delay: "1.05s" },
  { x: 326, y: 38, dur: "1.3s", delay: "0.55s" },
  { x: 358, y: 20, dur: "1.5s", delay: "0.1s" },
  { x: 388, y: 48, dur: "1.4s", delay: "0.75s" },
  { x: 130, y: 92, dur: "1.45s", delay: "0.6s" },
  { x: 240, y: 84, dur: "1.35s", delay: "1.2s" },
  { x: 340, y: 96, dur: "1.55s", delay: "0.4s" },
];

export default function WorkspaceScene({ onOpenTerminal }: WorkspaceSceneProps) {
  return (
    <div className="relative aspect-video w-full overflow-hidden select-none">
      {/* Catppuccin Latte (soft overcast daylight workspace) */}
      <Image
        src="/images/workspace-latte.jpg"
        alt="Anime illustration of a bearded software engineer coding by a large rainy overcast window"
        fill
        priority
        sizes="100vw"
        className="object-cover dark:hidden"
      />

      {/* Catppuccin Mocha (rainy-night workspace) */}
      <Image
        src="/images/workspace-mocha.jpg"
        alt="Anime illustration of a bearded software engineer coding by a large rainy-night city window"
        fill
        priority
        sizes="100vw"
        className="hidden object-cover dark:block"
      />

      {/* Subtle Falling Rain Overlay across Window Area */}
      <svg
        viewBox="0 0 420 260"
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-[50%] h-[68%] w-[50%] opacity-55 dark:opacity-70"
      >
        {RAIN_STREAKS.map((drop, i) => (
          <line
            key={i}
            x1={drop.x}
            y1={drop.y}
            x2={drop.x - 10}
            y2={drop.y + 26}
            stroke="var(--ctp-sky)"
            strokeWidth="1.4"
            strokeLinecap="round"
            className="animate-rain-drop"
            style={
              {
                "--rain-dur": drop.dur,
                "--rain-delay": drop.delay,
              } as React.CSSProperties
            }
          />
        ))}
        <polygon
          points="40,0 92,0 190,260 138,260"
          fill="var(--ctp-text)"
          opacity="0.06"
          className="animate-window-glint"
        />
      </svg>

      {/* Subtle Coffee Steam Overlay aligned to each theme's mug */}
      <svg
        viewBox="0 0 40 48"
        aria-hidden="true"
        className="pointer-events-none absolute top-[57%] left-[72%] h-[9%] w-[3.5%] opacity-70 dark:top-[63.5%] dark:left-[87.4%]"
      >
        <path
          d="M14 42 C11 30, 21 25, 17 12"
          fill="none"
          stroke="var(--ctp-subtext0)"
          strokeWidth="2"
          strokeLinecap="round"
          className="animate-steam"
          style={{ "--steam-delay": "0s" } as React.CSSProperties}
        />
        <path
          d="M25 42 C28 29, 19 24, 24 10"
          fill="none"
          stroke="var(--ctp-subtext0)"
          strokeWidth="1.8"
          strokeLinecap="round"
          className="animate-steam"
          style={{ "--steam-delay": "1.35s" } as React.CSSProperties}
        />
      </svg>

      {/* Blinking terminal cursor glow on screen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[62.5%] left-[49.5%] h-[1.8%] w-[0.55%] bg-ctp-teal animate-code-cursor dark:top-[57.8%] dark:left-[79.2%]"
      />

      {/* Seamless edge fades so scene blends borderlessly into background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ctp-base via-transparent to-ctp-base/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-[44%] bg-gradient-to-r from-ctp-base via-ctp-base/80 to-transparent"
      />

      {/* Interactive Monitor Hotspot (coords tuned per theme illustration) */}
      <InteractiveMonitor
        onOpenTerminal={onOpenTerminal}
        className="top-[36%] left-[42.5%] h-[35%] w-[22.8%] dark:top-[34.5%] dark:left-[70.5%] dark:h-[34%] dark:w-[24%]"
      />
    </div>
  );
}
