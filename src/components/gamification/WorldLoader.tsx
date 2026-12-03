"use client";

import { useEffect, useState } from "react";
import { eventContent } from "@/content/event";
import { PixelGrassBlock } from "@/components/pixel/PixelIcons";

const STORAGE_KEY = "gf_world_loaded";
const TOTAL_SEGMENTS = 12;

export function WorldLoader() {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);
  const [filled, setFilled] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alreadyVisited = false;
    try {
      alreadyVisited = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      alreadyVisited = false;
    }

    if (alreadyVisited || reducedMotion) {
      return;
    }

    let raf = 0;
    let fadeTimer = 0;

    raf = requestAnimationFrame(() => {
      setVisible(true);
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignore storage errors in private contexts
      }

      const start = performance.now();
      const duration = 1150;

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        setFilled(Math.ceil(progress * TOTAL_SEGMENTS));
        if (progress < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          setFading(true);
          fadeTimer = window.setTimeout(() => setVisible(false), 260);
        }
      };

      raf = requestAnimationFrame(tick);
    });

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(fadeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={eventContent.loader.text}
      className={`fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#0E1220] px-6 transition-opacity duration-250 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="pixel-panel w-full max-w-md p-6 text-center">
        <div className="mb-4 flex items-center justify-center gap-3">
          <PixelGrassBlock className="w-8 h-8 animate-voxel-bob" />
          <span className="font-display-pixel text-sm sm:text-base text-[#FCDB05]">
            {eventContent.brand.wordmark}
          </span>
        </div>

        <p className="font-sub-pixel text-lg font-bold text-[#F4F7FF] mb-1">
          {eventContent.loader.text}
        </p>
        <p className="text-xs text-[#B8C3DC] mb-5">{eventContent.loader.subtext}</p>

        {/* Segmented pixel progress bar */}
        <div
          className="grid grid-cols-12 gap-1 p-1.5 bg-[#090C16] border-2 border-[#4B4E5C]"
          aria-hidden="true"
        >
          {Array.from({ length: TOTAL_SEGMENTS }).map((_, index) => (
            <div
              key={index}
              className={`h-4 transition-colors duration-75 ${
                index < filled
                  ? "bg-[#5DAE3B] shadow-[inset_0_2px_0_#77D952,inset_0_-2px_0_#3F7E24]"
                  : "bg-[#151B2E]"
              }`}
            />
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between text-xs font-sub-pixel text-[#4AEDD9]">
          <span>{eventContent.loader.chunkLabel}</span>
          <span>{Math.min(100, Math.round((filled / TOTAL_SEGMENTS) * 100))}%</span>
        </div>
      </div>
    </div>
  );
}
