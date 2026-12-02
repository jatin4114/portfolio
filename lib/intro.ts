"use client";

import * as React from "react";

/**
 * Tiny external store so any component (hero text, 3D scene) can wait for the
 * preloader to finish before starting its entrance animation.
 */
let done = false;
const listeners = new Set<() => void>();

export function markIntroDone() {
  if (done) return;
  done = true;
  listeners.forEach((l) => l());
}

export function resetIntro() {
  done = false;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useIntroDone() {
  return React.useSyncExternalStore(
    subscribe,
    () => done,
    () => false
  );
}
