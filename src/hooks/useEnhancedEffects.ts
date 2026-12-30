"use client";

import { useEffect, useState } from "react";

type Connection = EventTarget & {
  saveData?: boolean;
  effectiveType?: string;
};

// Serve the static version first. Optional effects can wait until the page is idle.
export function useEnhancedEffects() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const { deviceMemory, connection } = navigator as Navigator & {
      deviceMemory?: number;
      connection?: Connection;
    };
    if (navigator.hardwareConcurrency <= 4 || (deviceMemory && deviceMemory <= 4)) return;

    const desktop = window.matchMedia(
      "(min-width: 1024px) and (pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)"
    );
    const evaluate = () => {
      const slow = connection?.saveData || ["slow-2g", "2g", "3g"].includes(connection?.effectiveType ?? "");
      setEnabled(desktop.matches && !slow);
    };

    let cancelIdle: (() => void) | undefined;
    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        const id = window.requestIdleCallback(evaluate);
        cancelIdle = () => window.cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(evaluate, 500);
        cancelIdle = () => window.clearTimeout(id);
      }
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    desktop.addEventListener("change", evaluate);
    connection?.addEventListener("change", evaluate);

    return () => {
      cancelIdle?.();
      window.removeEventListener("load", schedule);
      desktop.removeEventListener("change", evaluate);
      connection?.removeEventListener("change", evaluate);
    };
  }, []);

  return enabled;
}
