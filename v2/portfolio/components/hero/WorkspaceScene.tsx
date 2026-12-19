"use client";

import * as React from "react";
import Image from "next/image";
import InteractiveMonitor from "@/components/hero/InteractiveMonitor";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

interface WorkspaceSceneProps {
  onOpenTerminal: () => void;
}

const WINDOW_RAIN = [
  { x: 1120, y: 20, dur: "1.25s", delay: "0s" },
  { x: 1185, y: 110, dur: "1.45s", delay: "0.35s" },
  { x: 1215, y: 40, dur: "1.35s", delay: "0.8s" },
  { x: 1345, y: 25, dur: "1.3s", delay: "0.15s" },
  { x: 1395, y: 145, dur: "1.5s", delay: "0.6s" },
  { x: 1445, y: 65, dur: "1.25s", delay: "0.95s" },
  { x: 1495, y: 210, dur: "1.4s", delay: "0.25s" },
  { x: 1585, y: 35, dur: "1.35s", delay: "0.5s" },
  { x: 1635, y: 165, dur: "1.55s", delay: "0.1s" },
  { x: 1685, y: 80, dur: "1.3s", delay: "0.75s" },
  { x: 1735, y: 195, dur: "1.45s", delay: "0.4s" },
  { x: 1780, y: 45, dur: "1.4s", delay: "1.05s" },
  { x: 1850, y: 130, dur: "1.35s", delay: "0.2s" },
  { x: 1885, y: 280, dur: "1.5s", delay: "0.65s" },
  { x: 1845, y: 410, dur: "1.4s", delay: "0.9s" },
  { x: 1330, y: 290, dur: "1.45s", delay: "0.45s" },
  { x: 1465, y: 280, dur: "1.35s", delay: "1.15s" },
  { x: 1605, y: 255, dur: "1.5s", delay: "0.3s" },
];

function RainStreaks() {
  return (
    <>
      {WINDOW_RAIN.map((drop, i) => (
        <line
          key={i}
          x1={drop.x}
          y1={drop.y}
          x2={drop.x - 18}
          y2={drop.y + 46}
          stroke="var(--ctp-sky)"
          strokeWidth="2.2"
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
    </>
  );
}

export default function WorkspaceScene({ onOpenTerminal }: WorkspaceSceneProps) {
  return (
    <div className="relative aspect-video w-full overflow-hidden select-none">
      {/* Catppuccin Latte (soft overcast daylight workspace) */}
      <Image
        src={`${BASE_PATH}/images/workspace-latte.jpg`}
        alt="Anime illustration of a bearded software engineer coding by a large rainy overcast window"
        fill
        priority
        sizes="100vw"
        className="object-cover dark:hidden"
      />

      {/* Catppuccin Mocha (rainy-night workspace) */}
      <Image
        src={`${BASE_PATH}/images/workspace-mocha.jpg`}
        alt="Anime illustration of a bearded software engineer coding by a large rainy-night city window"
        fill
        priority
        sizes="100vw"
        className="hidden object-cover dark:block"
      />

      {/* Latte Outdoor Window Rain Layer (masked strictly to visible window glass) */}
      <svg
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45 dark:hidden"
      >
        <defs>
          <mask id="latte-window-mask">
            <rect width="1920" height="1080" fill="black" />
            <polygon
              points="1052,0 1920,0 1920,712 1052,678"
              fill="white"
            />
            {/* Window mullions */}
            <rect x="1246" y="0" width="44" height="720" fill="black" />
            <rect x="1536" y="0" width="32" height="720" fill="black" />
            <rect x="1806" y="0" width="28" height="720" fill="black" />
            {/* Foreground monitor, lamp, and developer */}
            <polygon
              points="1040,384 1252,400 1252,740 1040,740"
              fill="black"
            />
            <polygon
              points="1246,428 1435,428 1435,740 1246,740"
              fill="black"
            />
            <polygon
              points="1492,330 1920,330 1920,740 1492,740"
              fill="black"
            />
          </mask>
        </defs>
        <g mask="url(#latte-window-mask)">
          <RainStreaks />
        </g>
      </svg>

      {/* Mocha Outdoor Window Rain Layer (masked strictly to visible window glass) */}
      <svg
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none hidden h-full w-full opacity-60 dark:block"
      >
        <defs>
          <mask id="mocha-window-mask">
            <rect width="1920" height="1080" fill="black" />
            <polygon
              points="1080,0 1920,0 1920,715 1080,676"
              fill="white"
            />
            {/* Window divider mullion */}
            <rect x="1248" y="0" width="60" height="710" fill="black" />
            {/* Foreground developer head, desk lamp, and monitor */}
            <polygon
              points="1040,250 1205,250 1372,330 1372,710 1040,710"
              fill="black"
            />
            <polygon
              points="1356,374 1816,364 1816,740 1356,740"
              fill="black"
            />
          </mask>
        </defs>
        <g mask="url(#mocha-window-mask)">
          <RainStreaks />
        </g>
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
        className="pointer-events-none absolute top-[66.2%] left-[49.7%] h-[1.6%] w-[0.5%] -rotate-2 bg-ctp-teal animate-code-cursor dark:top-[57.8%] dark:left-[79.2%] dark:rotate-0"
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
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:block absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ctp-base to-transparent"
      />

      {/* Interactive Monitor Hotspot (coords tuned per theme illustration) */}
      <InteractiveMonitor
        onOpenTerminal={onOpenTerminal}
        className="top-[36%] left-[42.5%] h-[35%] w-[22.8%] dark:top-[34.5%] dark:left-[70.5%] dark:h-[34%] dark:w-[24%]"
      />
    </div>
  );
}
