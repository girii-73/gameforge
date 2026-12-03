"use client";

import LogoLoop, { type LogoItem } from "@/components/LogoLoop";
import { useGameWorld } from "@/components/gamification/GameWorldContext";
import { LazyMount } from "@/components/ui/LazyMount";
import { eventContent } from "@/content/event";

export function PartnersSection() {
  const { theme } = useGameWorld();

  if (!eventContent.partners.showPartners) {
    return null;
  }

  const logos: LogoItem[] = eventContent.partners.items.map((item) => ({
    node: (
      <div className="pixel-slot flex items-center gap-3 px-4 py-2.5">
        <span className="inline-block h-3 w-3 bg-[#5DAE3B] shrink-0" aria-hidden="true" />
        <div className="text-left">
          <p className="font-sub-pixel text-sm font-bold text-[var(--gf-ink)] whitespace-nowrap">
            {item.name}
          </p>
          <p className="font-display-pixel text-[8px] text-[var(--gf-accent-cyan)] uppercase">
            {item.role}
          </p>
        </div>
      </div>
    ),
    ariaLabel: `${item.name} (${item.role})`,
  }));

  return (
    <section
      id="partners"
      className="relative bg-[var(--gf-bg)] px-4 py-14 sm:px-6 sm:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <span className="inline-block border-2 border-[var(--gf-border-frame)] bg-[var(--gf-surface-elevated)] px-3 py-1 font-display-pixel text-[10px] text-[var(--gf-accent-cyan)] shadow-[3px_3px_0_var(--gf-border-frame)]">
            {eventContent.partners.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-[clamp(1rem,3.6vw,1.25rem)] text-[var(--gf-ink)]">
            {eventContent.partners.heading}
          </h2>
        </div>

        <LazyMount minHeightClass="min-h-[64px]">
          <div className="gf-voxel-scope">
            <LogoLoop
              logos={logos}
              speed={50}
              direction="left"
              gap={20}
              logoHeight={48}
              pauseOnHover={true}
              fadeOut={true}
              fadeOutColor={theme === "day" ? "#EAF4FF" : "#0E1220"}
              ariaLabel={eventContent.partners.heading}
            />
          </div>
        </LazyMount>
      </div>
    </section>
  );
}
