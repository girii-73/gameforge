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
      className="relative bg-[var(--gf-bg)] px-4 py-16 sm:px-6 lg:py-20"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 text-center sm:mb-7">
          <span className="inline-block border-2 border-[var(--gf-border-frame)] bg-[var(--gf-surface-elevated)] px-3 py-1 font-display-pixel text-[10px] text-[var(--gf-accent-cyan)] shadow-[3px_3px_0_var(--gf-border-frame)]">
            {eventContent.worldInfo.badge}
          </span>
          <h2 className="mt-3.5 font-display-pixel text-[clamp(1rem,3.5vw,1.5rem)] text-[var(--gf-ink)] leading-snug">
            {eventContent.worldInfo.heading}
          </h2>
        </div>

        <div className="pixel-panel mx-auto max-w-4xl bg-[var(--gf-surface)] p-[clamp(1.25rem,3vw,2.5rem)]">
          {/* Mobile short + expand toggle */}
          <div className="md:hidden">
            <ExpandableCopy
              shortText={eventContent.worldInfo.shortParagraph}
              longText={eventContent.worldInfo.paragraph}
              expandLabel={eventContent.worldInfo.expandLabel}
              collapseLabel={eventContent.worldInfo.collapseLabel}
              className="mx-auto max-w-[62ch] font-sans text-[clamp(1.0625rem,0.9rem+0.5vw,1.375rem)] font-medium leading-[1.7] text-[var(--gf-ink)]"
            />
          </div>

          {/* Desktop ScrollReveal: semantic <p>, Inter body scale, word-by-word unblur completing in viewport */}
          <div className="hidden md:block">
            <ScrollReveal
              as="p"
              mode="scrub"
              effect="fade"
              splitBy="words"
              baseOpacity={0.25}
              baseRotation={0}
              enableBlur={true}
              blurStrength={3.5}
              wordAnimationEnd="bottom 78%"
              textClassName="mx-auto max-w-[62ch] font-sans text-[clamp(1.0625rem,0.9rem+0.5vw,1.375rem)] font-medium leading-[1.7] text-[var(--gf-ink)]"
            >
              {eventContent.worldInfo.paragraph}
            </ScrollReveal>
          </div>
        </div>

        {/* Inventory-Slot Stat Tiles: Horizontal scroll-snap peek on mobile, grid on sm+ */}
        <div className="mt-6 flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-4 sm:overflow-visible sm:pb-0">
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
