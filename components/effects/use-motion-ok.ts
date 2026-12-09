"use client";

import * as React from "react";

/** False for reduced-motion users (and during SSR), so effects stay off for them. */
export function useMotionOk() {
  return React.useSyncExternalStore(
    (cb) => {
      const q = window.matchMedia("(prefers-reduced-motion: reduce)");
      q.addEventListener("change", cb);
      return () => q.removeEventListener("change", cb);
    },
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
}
