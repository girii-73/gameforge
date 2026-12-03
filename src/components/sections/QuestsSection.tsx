"use client";

import { useState } from "react";
import AnimatedContent from "@/components/AnimatedContent";
import PixelTransition from "@/components/PixelTransition";
import { DiamondOreSpot } from "@/components/pixel/DiamondOreSpot";
import { eventContent } from "@/content/event";

export function QuestsSection() {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});

  const toggleQuest = (id: string) => {
    setFlipped((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="quests"
      className="relative bg-[var(--gf-bg-alt)] px-4 py-14 sm:px-6 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#5DAE3B] px-3 py-1 font-display-pixel text-[10px] text-[#090C16] shadow-[3px_3px_0_#090C16]">
            {eventContent.quests.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-[clamp(1rem,4vw,1.5rem)] text-[var(--gf-ink)] leading-snug">
            {eventContent.quests.heading}
          </h2>
          <p className="mt-2 font-sub-pixel text-base sm:text-lg text-[var(--gf-ink-muted)]">
            {eventContent.quests.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {eventContent.quests.items.map((quest, index) => {
            const accentHex = quest.accent === "grass" ? "#5DAE3B" : "#4AEDD9";
            const badgeBg =
              quest.accent === "grass"
                ? "bg-[#5DAE3B] text-[#090C16]"
                : "bg-[#4AEDD9] text-[#090C16]";
            const isFlipped = Boolean(flipped[quest.id]);

            const frontCard = (
              <div className="pixel-panel flex h-full w-full flex-col justify-between p-5 sm:p-7 bg-[var(--gf-surface)]">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`px-2.5 py-1 font-display-pixel text-[10px] border border-[#090C16] ${badgeBg}`}>
                      {quest.questTag}
                    </span>
                    <span className="font-sub-pixel text-xs font-bold uppercase tracking-wider text-[var(--gf-accent-gold)]">
                      <span className="sm:hidden">{eventContent.quests.labels.tapToFlip}</span>
                      <span className="hidden sm:inline">{quest.tapHint}</span>
                    </span>
                  </div>

                  <h3 className="mt-4 font-display-pixel text-[clamp(1rem,3.5vw,1.35rem)] text-[var(--gf-ink)]">
                    {quest.title}
                  </h3>
                  <p className="mt-2 font-sub-pixel text-lg font-bold text-[var(--gf-accent-cyan)]">
                    {quest.subtitle}
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-[var(--gf-ink-muted)] line-clamp-2 sm:line-clamp-none">
                    {quest.summary}
                  </p>
                </div>

                <dl className="mt-4 space-y-1.5 border-t-2 border-[var(--gf-border-subtle)] pt-3 text-sm">
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="font-sub-pixel font-bold text-[var(--gf-ink-muted)]">
                      {eventContent.quests.labels.date}
                    </dt>
                    <dd className="text-[var(--gf-ink)] text-right">{quest.date}</dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="font-sub-pixel font-bold text-[var(--gf-ink-muted)]">
                      {eventContent.quests.labels.time}
                    </dt>
                    <dd className="text-[var(--gf-ink)] text-right">{quest.time}</dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="font-sub-pixel font-bold text-[var(--gf-ink-muted)]">
                      {eventContent.quests.labels.venue}
                    </dt>
                    <dd className="text-[var(--gf-accent-grass)] font-semibold text-right">
                      {quest.venue}
                    </dd>
                  </div>
                </dl>
              </div>
            );

            const backCard = (
              <div className="pixel-panel flex h-full w-full flex-col justify-between p-5 sm:p-7 bg-[var(--gf-surface-elevated)]">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`px-2.5 py-1 font-display-pixel text-[10px] border border-[#090C16] ${badgeBg}`}>
                      {quest.title}
                    </span>
                    <span className="font-sub-pixel text-xs font-bold text-[var(--gf-accent-gold)]">
                      <span className="sm:hidden">{eventContent.quests.labels.flipBack}</span>
                      <span className="hidden sm:inline">{eventContent.quests.labels.briefing}</span>
                    </span>
                  </div>

                  <p className="mt-3 text-base leading-relaxed text-[var(--gf-ink)]">
                    {quest.summary}
                  </p>

                  <ul className="mt-3 space-y-2">
                    {quest.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-[var(--gf-ink-muted)]">
                        <span
                          className="mt-2 h-2 w-2 shrink-0"
                          style={{ backgroundColor: accentHex }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-3 border-t-2 border-[var(--gf-border-subtle)] pt-3 text-xs sm:text-sm font-sub-pixel text-[var(--gf-accent-grass)]">
                  {quest.date} · {quest.time} · {quest.venue}
                </div>
              </div>
            );

            return (
              <AnimatedContent
                key={quest.id}
                distance={32}
                delay={Math.min(index * 0.08, 0.08)}
                duration={0.4}
                ease="power3.out"
                once={true}
              >
                <div className="gf-voxel-scope flex flex-col gap-2">
                  <PixelTransition
                    firstContent={frontCard}
                    secondContent={backCard}
                    gridSize={8}
                    pixelColor={accentHex}
                    pattern="dither"
                    pixelShape="square"
                    trigger="hover"
                    active={isFlipped ? true : undefined}
                    onActiveChange={(next) =>
                      setFlipped((prev) => ({ ...prev, [quest.id]: next }))
                    }
                    aspectRatio="0%"
                    className="w-full h-[460px] sm:h-[400px] !rounded-none cursor-pointer"
                  />

                  <button
                    type="button"
                    onClick={() => toggleQuest(quest.id)}
                    aria-pressed={isFlipped}
                    className="pixel-btn pixel-btn-stone sm:hidden w-full text-sm"
                  >
                    {isFlipped ? eventContent.quests.labels.flipBack : eventContent.quests.labels.tapToFlip}
                  </button>
                </div>
              </AnimatedContent>
            );
          })}
        </div>
      </div>

      {/* Hidden Diamond Ore #3 */}
      <DiamondOreSpot diamondId="quests" className="absolute right-3 bottom-3" />
    </section>
  );
}
