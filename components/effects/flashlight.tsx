"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { Flashlight, FlashlightOff } from "lucide-react";

/**
 * Navbar button for "flashlight mode": the page goes black except for a torch
 * around the pointer. Press F to toggle, Esc to switch the lights back on.
 */
export function FlashlightToggle() {
  const [on, setOn] = React.useState(false);
  const ref = React.useRef<HTMLDivElement | null>(null);
  const last = React.useRef({ x: -1, y: -1 });

  // start the torch where the pointer already is
  const attach = React.useCallback((el: HTMLDivElement | null) => {
    ref.current = el;
    const { x, y } = last.current;
    el?.style.setProperty("--tx", x < 0 ? "50vw" : `${x}px`);
    el?.style.setProperty("--ty", y < 0 ? "50vh" : `${y}px`);
  }, []);

  React.useEffect(() => {
    const move = (e: PointerEvent) => {
      last.current = { x: e.clientX, y: e.clientY };
      ref.current?.style.setProperty("--tx", `${e.clientX}px`);
      ref.current?.style.setProperty("--ty", `${e.clientY}px`);
    };
    const key = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement | null)?.closest("input, textarea");
      if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "f" || e.key === "F") setOn((v) => !v);
      if (e.key === "Escape") setOn(false);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", move, { passive: true });
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
      window.removeEventListener("keydown", key);
    };
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOn((v) => !v)}
        aria-pressed={on}
        aria-label="Flashlight mode"
        title="Flashlight mode (F)"
        data-cursor="Torch"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition hover:border-accent hover:text-accent aria-pressed:border-accent aria-pressed:text-accent"
      >
        {on ? <FlashlightOff className="h-4 w-4" /> : <Flashlight className="h-4 w-4" />}
      </button>
      {on
        ? createPortal(
            <div
              ref={attach}
              aria-hidden
              className="flashlight pointer-events-none fixed inset-0 z-[160]"
            >
              <span className="label absolute bottom-5 left-1/2 -translate-x-1/2 text-white/50">
                Press Esc for lights
              </span>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
