"use client";

import { useEffect, useRef } from "react";
import ScrollStack, { ScrollStackItem } from "@/components/ScrollStack";
import { DiamondOreSpot } from "@/components/pixel/DiamondOreSpot";
import { ExpandableCopy } from "@/components/ui/ExpandableCopy";
import { eventContent } from "@/content/event";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

const HOTBAR_SLOTS = [1, 2, 3, 4, 5, 6];

export function RunSection() {
  const { isMobileViewport } = useDeviceCapabilities();
  const sectionRef = useRef<HTMLElement | null>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const barProgressRef = useRef<HTMLDivElement | null>(null);
  const statusTextRef = useRef<HTMLSpanElement | null>(null);

  // Zero-state rAF-throttled hotbar progress update on scroll
  useEffect(() => {
    let raf = 0;
    let lastActive = -1;

    const updateHotbar = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight * 0.45);
      const passed = Math.max(0, window.innerHeight * 0.55 - rect.top);
      const progress = Math.min(1, passed / total);
      const activeCount = Math.max(1, Math.min(6, Math.ceil(progress * 6)));

      if (activeCount === lastActive) return;
      lastActive = activeCount;

      if (barProgressRef.current) {
        barProgressRef.current.setAttribute("aria-valuenow", String(activeCount));
      }
      if (statusTextRef.current) {
        statusTextRef.current.textContent = `${activeCount} / ${eventContent.runTimeline.hotbarStatusSuffix}`;
      }

      slotRefs.current.forEach((slotEl, idx) => {
        if (!slotEl) return;
        const charged = idx + 1 <= activeCount;
        slotEl.dataset.charged = charged ? "true" : "false";
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateHotbar);
    };

    updateHotbar();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      id="run"
      ref={sectionRef}
      className="relative bg-[var(--gf-bg-alt)] px-4 py-14 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#F97316] px-3 py-1 font-display-pixel text-[10px] text-[#090C16] shadow-[3px_3px_0_#090C16]">
            {eventContent.runTimeline.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-[clamp(1rem,4vw,1.5rem)] text-[var(--gf-ink)] leading-snug">
            {eventContent.runTimeline.heading}
          </h2>
          <p className="mt-2 font-sub-pixel text-base sm:text-lg text-[var(--gf-ink-muted)]">
            {eventContent.runTimeline.subheading}
          </p>
        </div>

        {/* Sticky 6-Slot Hotbar Graphic updated purely via DOM attributes / zero React re-renders */}
        <div className="sticky top-[82px] lg:top-[98px] z-20 mx-auto mb-7 max-w-md">
          <div className="pixel-panel bg-[var(--gf-surface)] p-3">
            <div className="mb-2 flex items-center justify-between text-xs font-sub-pixel">
              <span className="font-bold tracking-wider text-[var(--gf-accent-cyan)]">
                {eventContent.runTimeline.hotbarLabel}
              </span>
              <span
                ref={statusTextRef}
                className="font-bold text-[var(--gf-accent-gold)] tabular-nums"
              >
                1 / {eventContent.runTimeline.hotbarStatusSuffix}
              </span>
            </div>
            <div
              ref={barProgressRef}
              className="grid grid-cols-6 gap-1.5"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={6}
              aria-valuenow={1}
              aria-label="6-hour Sprintathon hotbar progress"
            >
              {HOTBAR_SLOTS.map((slot, idx) => (
                <div
                  key={slot}
                  ref={(el) => {
                    slotRefs.current[idx] = el;
                  }}
                  data-charged={idx === 0 ? "true" : "false"}
                  className="pixel-slot group/slot flex h-11 flex-col items-center justify-center transition-colors duration-200 data-[charged=true]:bg-[#5DAE3B]/25 data-[charged=true]:border-[#5DAE3B]"
                >
                  <span
                    className="h-3.5 w-3.5 bg-[#1C243C] group-data-[charged=true]/slot:bg-[#5DAE3B]"
                    aria-hidden="true"
                  />
                  <span className="mt-1 font-display-pixel text-[8px] text-[var(--gf-ink-muted)]">
                    H{slot}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="gf-voxel-scope">
          <ScrollStack
            useWindowScroll={true}
            smoothScroll={false}
            snap={false}
            itemDistance={isMobileViewport ? 44 : 84}
            itemStackDistance={isMobileViewport ? 12 : 20}
            stackPosition={isMobileViewport ? "180px" : "195px"}
            itemScale={isMobileViewport ? 0.02 : 0.03}
            baseScale={0.92}
            dimAmount={0.12}
            blurAmount={0}
            holdDistance={isMobileViewport ? 28 : 56}
            className="mx-auto max-w-3xl [&>div]:px-0 sm:[&>div]:px-6"
          >
            {eventContent.runTimeline.stages.map((stage) => (
              <ScrollStackItem
                key={stage.step}
                itemClassName="!rounded-none !h-auto min-h-[175px] sm:min-h-[215px] !p-5 sm:!p-7 !bg-[var(--gf-surface)] !text-[var(--gf-ink)] border-2 border-[var(--gf-border-frame)]"
                style={{
                  boxShadow:
                    "inset 4px 4px 0 0 var(--gf-bevel-light), inset -4px -4px 0 0 var(--gf-bevel-dark), 6px 6px 0 0 var(--gf-border-frame)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="border border-[#090C16] bg-[#4AEDD9] px-2.5 py-1 font-display-pixel text-[10px] text-[#090C16]">
                    {stage.badge} · #{stage.step}
                  </span>
                  <span className="font-sub-pixel text-sm font-bold text-[var(--gf-accent-gold)]">
                    {stage.time}
                  </span>
                </div>
                <h3 className="mt-3 font-display-pixel text-[clamp(0.95rem,3vw,1.15rem)] text-[var(--gf-ink)] leading-snug">
                  {stage.title}
                </h3>
                <div className="mt-2.5">
                  <ExpandableCopy
                    shortText={stage.short}
                    longText={stage.summary}
                    expandLabel={eventContent.worldInfo.expandLabel}
                    collapseLabel={eventContent.worldInfo.collapseLabel}
                    className="text-base leading-relaxed text-[var(--gf-ink-muted)]"
                  />
                </div>
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>
      </div>

      {/* Hidden Diamond Ore #5 */}
      <DiamondOreSpot diamondId="run" className="absolute right-3 bottom-3" />
    </section>
  );
}
