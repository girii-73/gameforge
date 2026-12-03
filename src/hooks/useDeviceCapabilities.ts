"use client";

import { useEffect, useState } from "react";

export interface DeviceCapabilities {
  mounted: boolean;
  reducedMotion: boolean;
  isTouch: boolean;
  isMobileViewport: boolean;
  isFinePointerDesktop: boolean;
  allowWebGL: boolean;
}

const DEFAULT_CAPABILITIES: DeviceCapabilities = {
  mounted: false,
  reducedMotion: false,
  isTouch: true,
  isMobileViewport: true,
  isFinePointerDesktop: false,
  allowWebGL: false,
};

export function useDeviceCapabilities(): DeviceCapabilities {
  const [caps, setCaps] = useState<DeviceCapabilities>(DEFAULT_CAPABILITIES);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointerQuery = window.matchMedia("(pointer: fine) and (hover: hover)");
    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");

    const evaluate = () => {
      const reducedMotion = motionQuery.matches;
      const isMobileViewport = window.innerWidth < 768;
      const isTouch = coarsePointerQuery.matches || !finePointerQuery.matches;
      const cores = navigator.hardwareConcurrency ?? 8;
      const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
      const isLowPower = cores <= 4 || (typeof memory === "number" && memory <= 4);
      const isFinePointerDesktop =
        finePointerQuery.matches && !isMobileViewport && !reducedMotion;
      const allowWebGL = !isMobileViewport && !isTouch && !isLowPower && !reducedMotion;

      setCaps({
        mounted: true,
        reducedMotion,
        isTouch,
        isMobileViewport,
        isFinePointerDesktop,
        allowWebGL,
      });
    };

    evaluate();
    motionQuery.addEventListener("change", evaluate);
    finePointerQuery.addEventListener("change", evaluate);
    coarsePointerQuery.addEventListener("change", evaluate);
    window.addEventListener("resize", evaluate);

    return () => {
      motionQuery.removeEventListener("change", evaluate);
      finePointerQuery.removeEventListener("change", evaluate);
      coarsePointerQuery.removeEventListener("change", evaluate);
      window.removeEventListener("resize", evaluate);
    };
  }, []);

  return caps;
}
