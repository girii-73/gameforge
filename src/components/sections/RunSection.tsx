"use client";

import { useEffect, useRef, useState } from "react";
import ScrollStack, { ScrollStackItem } from "@/components/ScrollStack";
import { eventContent } from "@/content/event";

const HOTBAR_SLOTS = [1, 2, 3, 4, 5, 6];

export function RunSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [filledSlots, setFilledSlots] = useState(1);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight * 0.45);
      const passed = Math.max(0, window.innerHeight * 0.55 - rect.top);
      const progress = Math.min(1, passed / total);
      const activeCount = Math.max(1, Math.min(6, Math.ceil(progress * 6)));
      setFilledSlots(activeCount);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      id="run"
      ref={sectionRef}
      className="relative bg-[#111626] px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#F97316] px-3 py-1 font-display-pixel text-[10px] text-[#090C16] shadow-[3px_3px_0_#090C16]">
            {eventContent.runTimeline.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-lg sm:text-2xl text-[#F4F7FF] leading-relaxed">
            {eventContent.runTimeline.heading}
          </h2>
          <p className="mt-2 font-sub-pixel text-base sm:text-lg text-[#B8C3DC]">
            {eventContent.runTimeline.subheading}
          </p>
        </div>

        {/* Sticky 6-Slot Hotbar Graphic that fills as you scroll */}
        <div className="sticky top-[78px] lg:top-[98px] z-20 mx-auto mb-8 max-w-md">
          <div className="pixel-panel bg-[#0E1220]/95 p-3">
            <div className="mb-2 flex items-center justify-between text-xs font-sub-pixel">
              <span className="font-bold tracking-wider text-[#4AEDD9]">
                {eventContent.runTimeline.hotbarLabel}
              </span>
              <span className="font-bold text-[#FCDB05]">
                {filledSlots} / {eventContent.runTimeline.hotbarStatusSuffix}
              </span>
            </div>
            <div
              className="grid grid-cols-6 gap-1.5"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={6}
              aria-valuenow={filledSlots}
              aria-label="6-hour Sprintathon hotbar progress"
            >
              {HOTBAR_SLOTS.map((slot) => {
                const isCharged = slot <= filledSlots;
                return (
                  <div
                    key={slot}
                    className={`pixel-slot flex h-11 flex-col items-center justify-center transition-colors duration-150 ${
                      isCharged
                        ? "bg-[#5DAE3B]/25 border-[#5DAE3B]"
                        : "bg-[#090C16]"
                    }`}
                  >
                    <span
                      className={`h-3.5 w-3.5 ${
                        isCharged
                          ? "bg-[#5DAE3B] shadow-[inset_2px_2px_0_#77D952]"
                          : "bg-[#1C243C]"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="mt-1 font-display-pixel text-[8px] text-[#B8C3DC]">
                      H{slot}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="gf-voxel-scope">
          <ScrollStack
            useWindowScroll={true}
            smoothScroll={false}
            snap={false}
            itemDistance={96}
            itemStackDistance={22}
            stackPosition="195px"
            itemScale={0.03}
            baseScale={0.9}
            dimAmount={0.14}
            blurAmount={0}
            holdDistance={64}
            className="mx-auto max-w-3xl"
          >
            {eventContent.runTimeline.stages.map((stage) => (
              <ScrollStackItem
                key={stage.step}
                itemClassName="!rounded-none !h-auto min-h-[210px] sm:min-h-[230px] !p-6 sm:!p-8 !bg-[#151B2E] !text-[#F4F7FF] border-2 border-[#090C16]"
                style={{
                  boxShadow:
                    "inset 4px 4px 0 0 #263152, inset -4px -4px 0 0 #0b0f1b, 6px 6px 0 0 #090C16",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="border border-[#090C16] bg-[#4AEDD9] px-2.5 py-1 font-display-pixel text-[10px] text-[#090C16]">
                    {stage.badge} · #{stage.step}
                  </span>
                  <span className="font-sub-pixel text-sm font-bold text-[#FCDB05]">
                    {stage.time}
                  </span>
                </div>
                <h3 className="mt-4 font-display-pixel text-base sm:text-lg text-[#F4F7FF] leading-relaxed">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#B8C3DC]">
                  {stage.summary}
                </p>
              </ScrollStackItem>
            ))}
          </ScrollStack>
        </div>
      </div>
    </section>
  );
}
