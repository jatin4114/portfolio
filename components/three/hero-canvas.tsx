"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import type { SceneColors } from "./hero-scene";

const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });

class Boundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function supportsWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

function readColors(dark: boolean): SceneColors {
  const css = getComputedStyle(document.documentElement);
  return {
    accent: css.getPropertyValue("--accent").trim() || "#c8ff2e",
    ink: css.getPropertyValue("--foreground").trim() || "#f1f0ea",
    dark,
  };
}

/**
 * Lazy-loaded WebGL hero. Falls back to a CSS glow when WebGL is unavailable
 * or the user prefers reduced motion; pauses rendering when scrolled away.
 */
export function HeroCanvas() {
  const { resolvedTheme } = useTheme();
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const [mode, setMode] = React.useState<"loading" | "webgl" | "fallback">("loading");
  const [visible, setVisible] = React.useState(true);
  const [colors, setColors] = React.useState<SceneColors | null>(null);

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMode(reduce || !supportsWebGL() ? "fallback" : "webgl");
  }, []);

  React.useEffect(() => {
    if (!resolvedTheme) return;
    // wait a frame so next-themes has swapped the class and CSS vars resolve
    const id = requestAnimationFrame(() => setColors(readColors(resolvedTheme === "dark")));
    return () => cancelAnimationFrame(id);
  }, [resolvedTheme]);

  React.useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const fallback = (
    <div
      aria-hidden
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(40% 50% at 70% 45%, color-mix(in srgb, var(--accent) 28%, transparent), transparent 70%)",
      }}
    />
  );

  return (
    <div ref={wrapRef} aria-hidden className="absolute inset-0">
      {mode === "fallback" ? (
        fallback
      ) : mode === "webgl" && colors ? (
        <Boundary fallback={fallback}>
          <HeroScene colors={colors} active={visible} />
        </Boundary>
      ) : null}
    </div>
  );
}
