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
  const [tip, setTip] = useState<string>(eventContent.easterEggs.loaderTips[0]);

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
      const tips = eventContent.easterEggs.loaderTips;
      setTip(tips[Math.floor(Math.random() * tips.length)] ?? tips[0]);
      setVisible(true);
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        // Ignore storage errors
      }

      const start = performance.now();
      const duration = 1100;

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        setFilled(Math.ceil(progress * TOTAL_SEGMENTS));
        if (progress < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          setFading(true);
          fadeTimer = window.setTimeout(() => setVisible(false), 200);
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
      className={`pointer-events-none fixed top-14 lg:top-24 left-1/2 -translate-x-1/2 z-[90] w-[min(92vw,420px)] transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        fading ? "opacity-0 -translate-y-2" : "opacity-100 translate-y-0"
      }`}
    >
      <div className="pixel-panel w-full p-4 sm:p-5 text-center bg-[#151B2E]/95 shadow-[6px_6px_0_#090C16]">
        <div className="mb-2.5 flex items-center justify-center gap-2.5">
          <PixelGrassBlock className="w-6 h-6" />
          <span className="font-display-pixel text-xs text-[#FCDB05]">
            {eventContent.loader.text}
          </span>
        </div>

        {/* Segmented pixel progress bar */}
        <div
          className="grid grid-cols-12 gap-1 p-1 bg-[#090C16] border-2 border-[#4B4E5C]"
          aria-hidden="true"
        >
          {Array.from({ length: TOTAL_SEGMENTS }).map((_, index) => (
            <div
              key={index}
              className={`h-3 ${
                index < filled
                  ? "bg-[#5DAE3B] shadow-[inset_0_2px_0_#77D952,inset_0_-2px_0_#3F7E24]"
                  : "bg-[#151B2E]"
              }`}
            />
          ))}
        </div>

        <p className="mt-2.5 text-xs leading-relaxed text-[#4AEDD9] font-sub-pixel">
          {tip}
        </p>

        <div className="mt-1.5 flex items-center justify-between text-[11px] font-sub-pixel text-[#B8C3DC]">
          <span>{eventContent.loader.chunkLabel}</span>
          <span className="tabular-nums">
            {Math.min(100, Math.round((filled / TOTAL_SEGMENTS) * 100))}%
          </span>
        </div>
      </div>
    </div>
  );
}
