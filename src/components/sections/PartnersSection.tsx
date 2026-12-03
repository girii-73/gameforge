"use client";

import LogoLoop, { type LogoItem } from "@/components/LogoLoop";
import { eventContent } from "@/content/event";

export function PartnersSection() {
  if (!eventContent.partners.showPartners) {
    return null;
  }

  const logos: LogoItem[] = eventContent.partners.items.map((item) => ({
    node: (
      <div className="pixel-slot flex items-center gap-3 px-4 py-2.5">
        <span className="inline-block h-3 w-3 bg-[#5DAE3B] shrink-0" aria-hidden="true" />
        <div className="text-left">
          <p className="font-sub-pixel text-sm font-bold text-[#F4F7FF] whitespace-nowrap">
            {item.name}
          </p>
          <p className="font-display-pixel text-[8px] text-[#4AEDD9] uppercase">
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
      className="relative bg-[#0E1220] px-4 py-14 sm:px-6 sm:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#1C243C] px-3 py-1 font-display-pixel text-[10px] text-[#4AEDD9] shadow-[3px_3px_0_#090C16]">
            {eventContent.partners.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-base sm:text-xl text-[#F4F7FF]">
            {eventContent.partners.heading}
          </h2>
        </div>

        <div className="gf-voxel-scope">
          <LogoLoop
            logos={logos}
            speed={55}
            direction="left"
            gap={20}
            logoHeight={48}
            pauseOnHover={true}
            fadeOut={true}
            fadeOutColor="#0E1220"
            ariaLabel={eventContent.partners.heading}
          />
        </div>
      </div>
    </section>
  );
}
