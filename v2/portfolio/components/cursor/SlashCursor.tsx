"use client";

import * as React from "react";

const INTERACTIVE_SELECTOR =
  'a, button, summary, input, textarea, select, [role="button"], [data-interactive="true"]';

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

  React.useEffect(() => {
    if (!enabled) return;

    const cursor = cursorRef.current;
    const glyph = glyphRef.current;
    if (!cursor || !glyph) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let visible = false;
    let rafId = 0;
    let activeTarget: Element | null = null;

    const setInteractiveState = (isInteractive: boolean) => {
      glyph.style.color = isInteractive
        ? "var(--ctp-teal)"
        : "var(--ctp-mauve)";
      if (isInteractive) {
        glyph.classList.remove("animate-slash-shake");
        // Force reflow so the brief shake replays cleanly on a new target.
        void glyph.offsetWidth;
        glyph.classList.add("animate-slash-shake");
      } else {
        glyph.classList.remove("animate-slash-shake");
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        visible = true;
        cursor.style.opacity = "1";
      }
    };

    const onPointerOver = (e: PointerEvent) => {
      const target =
        e.target instanceof Element
          ? e.target.closest(INTERACTIVE_SELECTOR)
          : null;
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
      cursor.style.opacity = "0";
      setInteractiveState(false);
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.28;
      currentY += (targetY - currentY) * 0.28;
      cursor.style.transform = `translate3d(${currentX + 10}px, ${currentY - 12}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerover", onPointerOver, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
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
  );
}
