"use client";

import CountUp from "@/components/CountUp";
import ScrollReveal from "@/components/ScrollReveal";
import { eventContent } from "@/content/event";

export function WorldInfoSection() {
  return (
    <section
      id="world-info"
      className="relative bg-[#0E1220] px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#1C243C] px-3 py-1 font-display-pixel text-[10px] text-[#4AEDD9] shadow-[3px_3px_0_#090C16]">
            {eventContent.worldInfo.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-lg sm:text-2xl text-[#F4F7FF] leading-relaxed">
            {eventContent.worldInfo.heading}
          </h2>
        </div>

        <div className="pixel-panel p-6 sm:p-8 bg-[#151B2E]">
          <ScrollReveal
            mode="enter"
            effect="rise"
            splitBy="words"
            baseOpacity={0.25}
            enableBlur={false}
            duration={0.55}
            stagger={0.02}
            textClassName="text-base sm:text-lg leading-relaxed text-[#F4F7FF] font-sans"
          >
            {eventContent.worldInfo.paragraph}
          </ScrollReveal>
        </div>

        {/* Inventory-Slot Stat Tiles */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {eventContent.worldInfo.stats.map((stat) => (
            <div
              key={stat.label}
              className="pixel-slot flex flex-col justify-between p-4 sm:p-5"
            >
              <div className="font-display-pixel text-2xl sm:text-3xl text-[#FCDB05]">
                {stat.isInfinity ? (
                  <span aria-label="Infinite">{stat.suffix}</span>
                ) : (
                  <CountUp
                    to={stat.value}
                    from={0}
                    duration={1.3}
                    suffix={stat.suffix}
                    className="tabular-nums"
                  />
                )}
              </div>
              <div className="mt-3">
                <p className="font-sub-pixel text-lg font-bold text-[#F4F7FF]">
                  {stat.label}
                </p>
                <p className="text-xs sm:text-sm text-[#B8C3DC]">{stat.sublabel}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
