"use client";

import { useGameWorld } from "@/components/gamification/GameWorldContext";
import { PixelBookIcon } from "@/components/pixel/PixelIcons";
import { eventContent } from "@/content/event";

export function RulebookSection() {
  const { openTermsModal } = useGameWorld();

  return (
    <section
      id="guidelines"
      className="relative bg-[var(--gf-bg-alt)] px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#C0392B] px-3 py-1 font-display-pixel text-[10px] text-[#FFFFFF] shadow-[3px_3px_0_#090C16]">
            {eventContent.rulebook.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-[clamp(1rem,4vw,1.5rem)] text-[var(--gf-ink)] leading-snug">
            {eventContent.rulebook.heading}
          </h2>
          <p className="mt-2 font-sans text-base sm:text-lg text-[var(--gf-ink-muted)]">
            {eventContent.rulebook.subheading}
          </p>
        </div>

        <div className="pixel-panel mx-auto max-w-2xl bg-[var(--gf-surface)] p-6 sm:p-8 text-center">
          <div className="flex flex-col items-center">
            <div className="pixel-slot p-3.5">
              <PixelBookIcon className="w-10 h-10" />
            </div>

            <span className="mt-4 inline-block border-2 border-[#090C16] bg-[#1C243C] px-3 py-1 font-display-pixel text-[9px] text-[#FCDB05]">
              {eventContent.rulebook.teaserBadge}
            </span>

            <h3 className="mt-4 font-sans text-xl sm:text-2xl font-bold text-[var(--gf-ink)]">
              {eventContent.rulebook.teaserHeading}
            </h3>

            <p className="mt-2 max-w-xl font-sans text-sm sm:text-base leading-relaxed text-[var(--gf-ink-muted)]">
              {eventContent.rulebook.teaserBody}
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => openTermsModal(true)}
                className="pixel-btn pixel-btn-diamond min-h-[44px] px-6 py-3 text-sm"
              >
                {eventContent.rulebook.termsButtonLabel}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
