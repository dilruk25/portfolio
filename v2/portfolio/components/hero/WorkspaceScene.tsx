"use client";

import * as React from "react";
import InteractiveMonitor from "@/components/hero/InteractiveMonitor";

interface WorkspaceSceneProps {
  onOpenTerminal: () => void;
}

const RAIN_DROPS = [
  { x: 76, y: 52, dur: "1.35s", delay: "0s" },
  { x: 108, y: 38, dur: "1.6s", delay: "0.35s" },
  { x: 144, y: 60, dur: "1.25s", delay: "0.7s" },
  { x: 178, y: 44, dur: "1.5s", delay: "0.15s" },
  { x: 215, y: 55, dur: "1.4s", delay: "0.95s" },
  { x: 248, y: 36, dur: "1.7s", delay: "0.5s" },
  { x: 282, y: 64, dur: "1.3s", delay: "0.2s" },
  { x: 316, y: 48, dur: "1.55s", delay: "0.85s" },
  { x: 350, y: 40, dur: "1.45s", delay: "1.1s" },
  { x: 94, y: 105, dur: "1.45s", delay: "0.6s" },
  { x: 162, y: 98, dur: "1.35s", delay: "1.25s" },
  { x: 232, y: 112, dur: "1.6s", delay: "0.4s" },
  { x: 304, y: 100, dur: "1.4s", delay: "0.9s" },
  { x: 366, y: 116, dur: "1.5s", delay: "0.1s" },
];

const CITY_LIGHTS = [
  { x: 84, y: 216, w: 6, h: 8, color: "var(--ctp-yellow)" },
  { x: 96, y: 228, w: 5, h: 6, color: "var(--ctp-peach)" },
  { x: 138, y: 194, w: 5, h: 7, color: "var(--ctp-sapphire)" },
  { x: 150, y: 212, w: 6, h: 6, color: "var(--ctp-yellow)" },
  { x: 196, y: 184, w: 6, h: 9, color: "var(--ctp-mauve)" },
  { x: 210, y: 204, w: 5, h: 6, color: "var(--ctp-yellow)" },
  { x: 264, y: 198, w: 6, h: 7, color: "var(--ctp-teal)" },
  { x: 276, y: 220, w: 5, h: 6, color: "var(--ctp-peach)" },
  { x: 326, y: 190, w: 6, h: 8, color: "var(--ctp-yellow)" },
  { x: 342, y: 214, w: 5, h: 7, color: "var(--ctp-lavender)" },
];

export default function WorkspaceScene({ onOpenTerminal }: WorkspaceSceneProps) {
  return (
    <div className="relative mx-auto w-full max-w-4xl select-none">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-ctp-mantle/90 shadow-2xl shadow-ctp-crust/40">
        <svg
          viewBox="0 0 920 540"
          role="img"
          aria-label="Illustrated bearded developer coding on a glowing monitor at a desk during a rainy night"
          className="block h-auto w-full"
        >
          <defs>
            <linearGradient id="roomWall" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="var(--ctp-mantle)" />
              <stop offset="100%" stopColor="var(--ctp-base)" />
            </linearGradient>

            <linearGradient id="windowSky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--workspace-sky-top)" />
              <stop offset="100%" stopColor="var(--workspace-sky-bottom)" />
            </linearGradient>

            <radialGradient id="lampGlow" cx="35%" cy="15%" r="75%">
              <stop offset="0%" stopColor="var(--ctp-yellow)" stopOpacity="0.28" />
              <stop offset="55%" stopColor="var(--ctp-peach)" stopOpacity="0.1" />
              <stop offset="100%" stopColor="var(--ctp-peach)" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="monitorGlow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="var(--ctp-teal)" stopOpacity="0.28" />
              <stop offset="65%" stopColor="var(--ctp-mauve)" stopOpacity="0.08" />
              <stop offset="100%" stopColor="var(--ctp-teal)" stopOpacity="0" />
            </radialGradient>

            <clipPath id="windowPaneClip">
              <rect x="64" y="48" width="322" height="236" rx="8" />
            </clipPath>
          </defs>

          {/* Room Backdrop */}
          <rect width="920" height="540" fill="url(#roomWall)" />

          {/* Subtle Shelf + Books / Vinyls */}
          <rect x="470" y="64" width="230" height="8" rx="4" fill="var(--ctp-surface1)" />
          <rect x="488" y="28" width="16" height="36" rx="2" fill="var(--ctp-mauve)" opacity="0.7" />
          <rect x="508" y="34" width="14" height="30" rx="2" fill="var(--ctp-teal)" opacity="0.75" />
          <rect x="526" y="24" width="18" height="40" rx="2" fill="var(--ctp-blue)" opacity="0.7" />
          <rect x="556" y="38" width="34" height="26" rx="3" fill="var(--ctp-surface0)" />
          <circle cx="573" cy="51" r="8" fill="var(--ctp-crust)" stroke="var(--ctp-peach)" strokeWidth="1.5" />

          {/* Rainy Window */}
          <rect
            x="54"
            y="38"
            width="342"
            height="256"
            rx="12"
            fill="var(--ctp-crust)"
            stroke="var(--ctp-surface1)"
            strokeWidth="3"
          />
          <rect x="64" y="48" width="322" height="236" rx="8" fill="url(#windowSky)" />

          <g clipPath="url(#windowPaneClip)">
            {/* Distant skyline silhouettes */}
            <path
              d="M64 284 L64 210 L92 210 L92 190 L122 190 L122 222 L134 222 L134 176 L172 176 L172 204 L188 204 L188 164 L234 164 L234 206 L254 206 L254 182 L296 182 L296 218 L316 218 L316 172 L356 172 L356 202 L386 202 L386 284 Z"
              fill="var(--ctp-crust)"
              opacity="0.72"
            />

            {/* Soft city window bokeh */}
            {CITY_LIGHTS.map((light, i) => (
              <rect
                key={i}
                x={light.x}
                y={light.y}
                width={light.w}
                height={light.h}
                rx="1.5"
                fill={light.color}
                opacity="0.58"
              />
            ))}

            {/* Animated Falling Rain */}
            {RAIN_DROPS.map((drop, i) => (
              <line
                key={i}
                x1={drop.x}
                y1={drop.y}
                x2={drop.x - 8}
                y2={drop.y + 24}
                stroke="var(--ctp-sky)"
                strokeWidth="1.6"
                strokeLinecap="round"
                opacity="0.65"
                className="animate-rain-drop"
                style={
                  {
                    "--rain-dur": drop.dur,
                    "--rain-delay": drop.delay,
                  } as React.CSSProperties
                }
              />
            ))}

            {/* Window reflection sheen */}
            <polygon
              points="75,48 122,48 210,284 163,284"
              fill="var(--ctp-text)"
              opacity="0.08"
              className="animate-window-glint"
            />
          </g>

          {/* Window Crossbars */}
          <rect x="223" y="48" width="5" height="236" fill="var(--ctp-surface0)" />
          <rect x="64" y="166" width="322" height="5" fill="var(--ctp-surface0)" />

          {/* Ambient Desk Lamp Glow */}
          <ellipse cx="165" cy="315" rx="145" ry="110" fill="url(#lampGlow)" />

          {/* Desk Lamp */}
          <path
            d="M88 398 L136 398 L130 388 L94 388 Z"
            fill="var(--ctp-surface2)"
          />
          <path
            d="M112 388 L94 295 L146 250"
            fill="none"
            stroke="var(--ctp-surface2)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M132 246 L176 266 L154 278 L128 262 Z"
            fill="var(--ctp-peach)"
          />
          <ellipse cx="155" cy="272" rx="10" ry="5" fill="var(--ctp-yellow)" />

          {/* Monitor Ambient Glow */}
          <ellipse cx="645" cy="252" rx="220" ry="145" fill="url(#monitorGlow)" />

          {/* Desk Surface */}
          <rect x="24" y="396" width="872" height="24" rx="6" fill="var(--ctp-surface0)" />
          <rect x="44" y="420" width="832" height="120" fill="var(--ctp-crust)" opacity="0.88" />
          {/* Desk Mat */}
          <rect
            x="408"
            y="393"
            width="405"
            height="10"
            rx="4"
            fill="var(--ctp-surface1)"
          />

          {/* Subtle Electronic Music Equalizer Strip under Monitor */}
          <g opacity="0.85">
            <rect x="466" y="376" width="76" height="16" rx="4" fill="var(--ctp-crust)" />
            <rect x="474" y="382" width="4" height="6" rx="1" fill="var(--ctp-mauve)" />
            <rect x="481" y="379" width="4" height="9" rx="1" fill="var(--ctp-teal)" />
            <rect x="488" y="381" width="4" height="7" rx="1" fill="var(--ctp-blue)" />
            <rect x="495" y="378" width="4" height="10" rx="1" fill="var(--ctp-mauve)" />
            <rect x="502" y="382" width="4" height="6" rx="1" fill="var(--ctp-teal)" />
            <rect x="509" y="380" width="4" height="8" rx="1" fill="var(--ctp-peach)" />
            <rect x="516" y="383" width="4" height="5" rx="1" fill="var(--ctp-lavender)" />
            <rect x="523" y="380" width="12" height="8" rx="2" fill="var(--ctp-surface1)" />
          </g>

          {/* Monitor Stand & Bezel */}
          <rect x="628" y="346" width="34" height="44" rx="4" fill="var(--ctp-surface1)" />
          <rect x="588" y="386" width="114" height="8" rx="4" fill="var(--ctp-surface2)" />
          <rect
            x="466"
            y="128"
            width="358"
            height="224"
            rx="14"
            fill="var(--ctp-crust)"
            stroke="var(--ctp-surface2)"
            strokeWidth="3"
          />

          {/* Monitor Screen */}
          <rect x="480" y="142" width="330" height="196" rx="8" fill="#11111b" />
          {/* Editor Top Bar */}
          <rect x="480" y="142" width="330" height="22" rx="8" fill="#181825" />
          <circle cx="496" cy="153" r="3.5" fill="#f38ba8" />
          <circle cx="508" cy="153" r="3.5" fill="#f9e2af" />
          <circle cx="520" cy="153" r="3.5" fill="#a6e3a1" />
          <text
            x="540"
            y="156"
            fill="#a6adc8"
            fontSize="9"
            fontFamily="var(--font-geist-mono), monospace"
          >
            dilruk@workspace:~
          </text>

          {/* Code Lines inside Monitor */}
          <g fontFamily="var(--font-geist-mono), monospace" fontSize="10.5">
            <text x="498" y="184" fill="#cba6f7">
              @RestController
            </text>
            <text x="498" y="202" fill="#89b4fa">
              class
            </text>
            <text x="536" y="202" fill="#f9e2af">
              RainyNightService
            </text>
            <text x="648" y="202" fill="#cdd6f4">
              {"{"}
            </text>
            <text x="514" y="222" fill="#94e2d5">
              Stream&lt;Event&gt;
            </text>
            <text x="605" y="222" fill="#cdd6f4">
              build()
            </text>
            <text x="652" y="222" fill="#cdd6f4">
              {"{"}
            </text>
            <text x="530" y="242" fill="#a6adc8">
              return kafka.publish(
            </text>
            <text x="546" y="260" fill="#a6e3a1">
              &quot;workspace.ready&quot;
            </text>
            <text x="530" y="278" fill="#a6adc8">
              );
            </text>
            <text x="514" y="296" fill="#cdd6f4">
              {"}"}
            </text>
            <text x="498" y="314" fill="#cdd6f4">
              {"}"}
            </text>
            {/* Terminal prompt line + blinking cursor */}
            <text x="498" y="330" fill="#94e2d5">
              $ ./open-terminal --interactive
            </text>
            <rect
              x="706"
              y="320"
              width="7"
              height="12"
              rx="1"
              fill="#cba6f7"
              className="animate-code-cursor"
            />
          </g>

          {/* Coffee Cup + Animated Steam */}
          <g>
            <path
              d="M396 364 C394 352, 404 348, 401 336"
              fill="none"
              stroke="var(--ctp-subtext0)"
              strokeWidth="2"
              strokeLinecap="round"
              className="animate-steam"
              style={{ "--steam-delay": "0s" } as React.CSSProperties}
            />
            <path
              d="M408 364 C411 350, 402 346, 407 334"
              fill="none"
              stroke="var(--ctp-subtext0)"
              strokeWidth="2"
              strokeLinecap="round"
              className="animate-steam"
              style={{ "--steam-delay": "1.4s" } as React.CSSProperties}
            />
            <rect x="387" y="368" width="32" height="28" rx="6" fill="var(--ctp-rosewater)" />
            <path
              d="M419 374 C429 374, 429 390, 419 390"
              fill="none"
              stroke="var(--ctp-rosewater)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <ellipse cx="403" cy="368" rx="14" ry="3.5" fill="var(--ctp-peach)" opacity="0.65" />
          </g>

          {/* Mechanical Keyboard & Mouse */}
          <rect x="478" y="388" width="164" height="10" rx="3" fill="var(--ctp-surface2)" />
          <rect x="486" y="385" width="148" height="4" rx="1.5" fill="var(--ctp-mauve)" opacity="0.55" />
          <ellipse cx="688" cy="391" rx="18" ry="6" fill="var(--ctp-surface2)" />

          {/* Chair Back */}
          <path
            d="M174 282 C164 335, 168 415, 186 458 L216 458 C202 415, 198 345, 204 282 Z"
            fill="var(--ctp-surface0)"
          />
          <rect x="234" y="458" width="18" height="62" rx="4" fill="var(--ctp-surface1)" />
          <rect x="192" y="514" width="102" height="10" rx="5" fill="var(--ctp-surface1)" />

          {/* Bearded Developer Character */}
          <g>
            {/* Torso / Cozy Hoodie */}
            <path
              d="M214 294 C214 268, 286 266, 306 296 L326 398 L212 398 Z"
              fill="var(--ctp-surface1)"
            />
            {/* Hoodie Collar */}
            <path
              d="M250 282 C264 298, 286 296, 298 282"
              fill="none"
              stroke="var(--ctp-surface2)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            {/* Forearm & Hand reaching keyboard */}
            <path
              d="M266 324 L350 374 L474 388"
              fill="none"
              stroke="var(--ctp-surface2)"
              strokeWidth="22"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <ellipse cx="474" cy="388" rx="13" ry="7" fill="var(--ctp-rosewater)" />

            {/* Neck */}
            <rect x="256" y="254" width="24" height="28" rx="8" fill="var(--ctp-rosewater)" />

            {/* Head */}
            <ellipse cx="272" cy="224" rx="34" ry="38" fill="var(--ctp-rosewater)" />

            {/* Hair */}
            <path
              d="M236 218 C234 184, 272 174, 302 192 C310 198, 308 212, 300 214 C290 202, 266 198, 248 216 Z"
              fill="var(--ctp-crust)"
            />

            {/* Beard & Mustache */}
            <path
              d="M244 234 C244 262, 268 272, 296 264 C308 258, 309 240, 304 232 C294 238, 278 242, 266 236 Z"
              fill="var(--ctp-crust)"
            />
            <path
              d="M278 238 C288 238, 296 240, 302 244"
              fill="none"
              stroke="var(--ctp-surface0)"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Glasses with subtle monitor reflection */}
            <rect
              x="278"
              y="211"
              width="24"
              height="15"
              rx="4"
              fill="var(--ctp-teal)"
              fillOpacity="0.16"
              stroke="var(--ctp-text)"
              strokeWidth="2.4"
            />
            <line
              x1="256"
              y1="217"
              x2="278"
              y2="217"
              stroke="var(--ctp-text)"
              strokeWidth="2.2"
            />

            {/* Over-ear Headphones */}
            <path
              d="M248 220 C246 184, 286 176, 296 194"
              fill="none"
              stroke="var(--ctp-mauve)"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <ellipse
              cx="248"
              cy="222"
              rx="10"
              ry="14"
              fill="var(--ctp-surface0)"
              stroke="var(--ctp-mauve)"
              strokeWidth="2.5"
            />
          </g>
        </svg>

        {/* Interactive Monitor Hotspot aligned over the monitor screen (x=466..824 of 920, y=128..352 of 540) */}
        <InteractiveMonitor
          onOpenTerminal={onOpenTerminal}
          className="top-[23.7%] left-[50.65%] h-[41.5%] w-[38.9%]"
        />
      </div>
    </div>
  );
}
