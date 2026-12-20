"use client";

import * as React from "react";

const INTERACTIVE_SELECTOR =
  'a, button, summary, input, textarea, select, [role="button"], [data-interactive="true"]';
const TRAIL_COUNT = 8;

function subscribePointerCapability(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const fineMql = window.matchMedia("(pointer: fine)");
  const motionMql = window.matchMedia("(prefers-reduced-motion: reduce)");
  fineMql.addEventListener("change", callback);
  motionMql.addEventListener("change", callback);
  return () => {
    fineMql.removeEventListener("change", callback);
    motionMql.removeEventListener("change", callback);
  };
}

function getPointerCapabilitySnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function getServerPointerSnapshot(): boolean {
  return false;
}

export default function SlashCursor() {
  const enabled = React.useSyncExternalStore(
    subscribePointerCapability,
    getPointerCapabilitySnapshot,
    getServerPointerSnapshot
  );
  const cursorRef = React.useRef<HTMLDivElement>(null);
  const glyphRef = React.useRef<HTMLSpanElement>(null);
  const trailRef = React.useRef<HTMLDivElement>(null);
  const trailNodeRefs = React.useRef<Array<HTMLSpanElement | null>>([]);

  React.useEffect(() => {
    if (!enabled) return;

    const cursor = cursorRef.current;
    const glyph = glyphRef.current;
    const trail = trailRef.current;
    const trailNodes = trailNodeRefs.current;
    if (!cursor || !glyph || !trail) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let visible = false;
    let trailAlpha = 0;
    let rafId = 0;
    let activeTarget: Element | null = null;
    const points = Array.from({ length: TRAIL_COUNT }, () => ({ x: -100, y: -100 }));

    const setInteractiveState = (isInteractive: boolean) => {
      glyph.style.color = isInteractive ? "var(--ctp-teal)" : "var(--ctp-mauve)";
      if (isInteractive) {
        glyph.classList.remove("animate-slash-shake");
        // Force reflow so the brief shake replays cleanly on a new target.
        void glyph.offsetWidth;
        glyph.classList.add("animate-slash-shake");
      } else {
        glyph.classList.remove("animate-slash-shake");
      }
    };

    const tick = () => {
      rafId = 0;
      currentX += (targetX - currentX) * 0.28;
      currentY += (targetY - currentY) * 0.28;
      cursor.style.transform = `translate3d(${currentX + 10}px, ${currentY - 12}px, 0)`;

      const dist = Math.hypot(targetX - points[0].x, targetY - points[0].y);
      trailAlpha = dist > 0.8 ? 1 : trailAlpha < 0.01 ? 0 : trailAlpha * 0.88;
      points[0].x += (targetX - points[0].x) * 0.38;
      points[0].y += (targetY - points[0].y) * 0.38;
      for (let i = 1; i < TRAIL_COUNT; i++) {
        points[i].x += (points[i - 1].x - points[i].x) * 0.38;
        points[i].y += (points[i - 1].y - points[i].y) * 0.38;
      }
      for (let i = 0; i < TRAIL_COUNT; i++) {
        const node = trailNodes[i];
        if (!node) continue;
        const scale = 1 - i * 0.08;
        node.style.opacity = String(trailAlpha * (1 - i / TRAIL_COUNT));
        node.style.transform = `translate3d(${points[i].x - 20}px, ${points[i].y - 20}px, 0) scale(${scale})`;
      }

      if (Math.hypot(targetX - currentX, targetY - currentY) > 0.2 || trailAlpha > 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;
      trailAlpha = 1;
      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        for (const pt of points) {
          pt.x = targetX;
          pt.y = targetY;
        }
        visible = true;
        cursor.style.opacity = "1";
        trail.style.opacity = "1";
      }
      scheduleTick();
    };

    const onPointerOver = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target.closest(INTERACTIVE_SELECTOR) : null;
      if (target && target !== activeTarget) {
        activeTarget = target;
        setInteractiveState(true);
      } else if (!target && activeTarget) {
        activeTarget = null;
        setInteractiveState(false);
      }
    };

    const onPointerLeave = () => {
      visible = false;
      activeTarget = null;
      trailAlpha = 0;
      cursor.style.opacity = "0";
      trail.style.opacity = "0";
      setInteractiveState(false);
      scheduleTick();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={trailRef}
        data-testid="slash-cursor-trail"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 opacity-0 mix-blend-multiply transition-opacity duration-150 select-none dark:mix-blend-screen"
      >
        {Array.from({ length: TRAIL_COUNT }, (_, i) => (
          <span
            key={i}
            ref={(el) => {
              trailNodeRefs.current[i] = el;
            }}
            className="fixed top-0 left-0 size-10 rounded-full opacity-0"
            style={{ background: "var(--cursor-glow)", willChange: "transform, opacity" }}
          />
        ))}
      </div>
      <div
        ref={cursorRef}
        data-testid="slash-cursor"
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 opacity-0 transition-opacity duration-150 select-none"
        style={{ willChange: "transform" }}
      >
        <span
          ref={glyphRef}
          className="inline-block font-mono text-lg font-bold tracking-tight drop-shadow-[0_1px_6px_rgba(17,17,27,0.35)]"
          style={{ color: "var(--ctp-mauve)" }}
        >
          /
        </span>
      </div>
    </>
  );
}
