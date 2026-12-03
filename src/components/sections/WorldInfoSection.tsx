"use client";

import CountUp from "@/components/CountUp";
import ScrollReveal from "@/components/ScrollReveal";
import { DiamondOreSpot } from "@/components/pixel/DiamondOreSpot";
import { ExpandableCopy } from "@/components/ui/ExpandableCopy";
import { eventContent } from "@/content/event";

export function WorldInfoSection() {
  return (
    <section
      id="world-info"
      className="relative bg-[var(--gf-bg)] px-4 py-14 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <span className="inline-block border-2 border-[var(--gf-border-frame)] bg-[var(--gf-surface-elevated)] px-3 py-1 font-display-pixel text-[10px] text-[var(--gf-accent-cyan)] shadow-[3px_3px_0_var(--gf-border-frame)]">
            {eventContent.worldInfo.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-[clamp(1rem,4vw,1.5rem)] text-[var(--gf-ink)] leading-snug">
            {eventContent.worldInfo.heading}
          </h2>
        </div>

        <div className="pixel-panel p-5 sm:p-8 bg-[var(--gf-surface)]">
          {/* Mobile short + expand toggle */}
          <div className="md:hidden">
            <ExpandableCopy
              shortText={eventContent.worldInfo.shortParagraph}
              longText={eventContent.worldInfo.paragraph}
              expandLabel={eventContent.worldInfo.expandLabel}
              collapseLabel={eventContent.worldInfo.collapseLabel}
              className="text-base leading-relaxed text-[var(--gf-ink)] font-sans"
            />
          </div>

          {/* Desktop smooth ScrollReveal (fires once, line/fade clean) */}
          <div className="hidden md:block">
            <ScrollReveal
              mode="enter"
              effect="fade"
              splitBy="lines"
              baseOpacity={0.2}
              enableBlur={false}
              duration={0.45}
              stagger={0.07}
              textClassName="text-lg leading-relaxed text-[var(--gf-ink)] font-sans"
            >
              {eventContent.worldInfo.paragraph}
            </ScrollReveal>
          </div>
        </div>

        {/* Inventory-Slot Stat Tiles: Horizontal scroll-snap peek on mobile, grid on sm+ */}
        <div className="mt-7 flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-4 sm:overflow-visible sm:pb-0">
          {eventContent.worldInfo.stats.map((stat) => (
            <div
              key={stat.label}
              className="pixel-slot flex w-[72vw] shrink-0 snap-start flex-col justify-between p-4 sm:w-auto sm:p-5"
            >
              <div className="font-display-pixel text-2xl sm:text-3xl text-[var(--gf-accent-gold)] tabular-nums">
                {stat.isInfinity ? (
                  <span aria-label="Infinite">{stat.suffix}</span>
                ) : (
                  <CountUp
                    to={stat.value}
                    from={0}
                    duration={1.1}
                    suffix={stat.suffix}
                    className="tabular-nums"
                  />
                )}
              </div>
              <div className="mt-3">
                <p className="font-sub-pixel text-lg font-bold text-[var(--gf-ink)]">
                  {stat.label}
                </p>
                <p className="text-sm text-[var(--gf-ink-muted)]">{stat.sublabel}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hidden Diamond Ore #2 */}
      <DiamondOreSpot diamondId="world-info" className="absolute right-3 bottom-3" />
    </section>
  );
}
