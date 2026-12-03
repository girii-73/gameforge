"use client";

import { useState } from "react";
import { eventContent } from "@/content/event";
import { DiamondOreSpot } from "@/components/pixel/DiamondOreSpot";

const HOTBAR_SLOTS = [1, 2, 3, 4, 5, 6];

export function RunSection() {
  const [selectedHour, setSelectedHour] = useState(1);

  return (
    <section
      id="run"
      className="relative bg-[var(--gf-bg-alt)] px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#F97316] px-3 py-1 font-display-pixel text-[10px] text-[#090C16] shadow-[3px_3px_0_#090C16]">
            {eventContent.runTimeline.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-[clamp(1rem,4vw,1.5rem)] text-[var(--gf-ink)] leading-snug">
            {eventContent.runTimeline.heading}
          </h2>
          <p className="mt-2 font-sans text-base sm:text-lg text-[var(--gf-ink-muted)]">
            {eventContent.runTimeline.subheading}
          </p>
        </div>

        {/* Confirmed 6-Slot Sprintathon Hotbar */}
        <div className="mx-auto mb-6 max-w-md">
          <div className="pixel-panel bg-[var(--gf-surface)] p-3 sm:p-4">
            <div className="mb-2.5 flex items-center justify-between text-xs font-sub-pixel">
              <span className="font-bold tracking-wider text-[var(--gf-accent-cyan)]">
                {eventContent.runTimeline.hotbarLabel}
              </span>
              <span className="font-bold text-[var(--gf-accent-gold)] tabular-nums">
                HOUR {selectedHour} / {eventContent.runTimeline.hotbarStatusSuffix}
              </span>
            </div>
            <div
              className="grid grid-cols-6 gap-1.5"
              role="group"
              aria-label="6-hour Sprintathon hotbar slots"
            >
              {HOTBAR_SLOTS.map((slot) => {
                const isLit = slot <= selectedHour;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedHour(slot)}
                    aria-pressed={selectedHour === slot}
                    aria-label={`Hour ${slot} of 6`}
                    className={`pixel-slot flex min-h-[46px] flex-col items-center justify-center transition-colors duration-200 cursor-pointer ${
                      isLit
                        ? "bg-[#5DAE3B]/25 border-[#5DAE3B]"
                        : "hover:border-[#4AEDD9]"
                    }`}
                  >
                    <span
                      className={`h-3.5 w-3.5 ${isLit ? "bg-[#5DAE3B]" : "bg-[#1C243C]"}`}
                      aria-hidden="true"
                    />
                    <span className="mt-1 font-display-pixel text-[8px] text-[var(--gf-ink-muted)]">
                      H{slot}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Schedule Teaser Card (no invented timings) */}
        <div className="pixel-panel mx-auto max-w-2xl bg-[var(--gf-surface)] p-6 sm:p-8 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#1C243C] px-3 py-1 font-display-pixel text-[9px] text-[#FCDB05]">
            {eventContent.runTimeline.teaserBadge}
          </span>
          <h3 className="mt-4 font-sans text-xl sm:text-2xl font-bold text-[var(--gf-ink)]">
            {eventContent.runTimeline.teaserHeading}
          </h3>
          <p className="mx-auto mt-2 max-w-xl font-sans text-sm sm:text-base leading-relaxed text-[var(--gf-ink-muted)]">
            {eventContent.runTimeline.teaserBody}
          </p>
        </div>
      </div>

      {/* Hidden Diamond Ore #5 */}
      <DiamondOreSpot diamondId="run" className="absolute right-3 bottom-3" />
    </section>
  );
}
