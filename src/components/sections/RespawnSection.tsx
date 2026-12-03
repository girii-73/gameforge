"use client";

import { useState } from "react";
import HoldButton from "@/components/HoldButton";
import { useGameWorld } from "@/components/gamification/GameWorldContext";
import { eventContent } from "@/content/event";
import { soundEngine } from "@/lib/sound";

export function RespawnSection() {
  const { openTermsModal } = useGameWorld();
  const [launched, setLaunched] = useState(false);

  const handleComplete = () => {
    setLaunched(true);
    soundEngine.playAchievement();
    openTermsModal(false);
  };

  return (
    <section
      id="respawn"
      className="relative bg-[var(--gf-bg-alt)] px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-block border-2 border-[#090C16] bg-[#5DAE3B] px-3 py-1 font-display-pixel text-[10px] text-[#090C16] shadow-[3px_3px_0_#090C16]">
          {eventContent.respawn.badge}
        </span>

        <h2 className="mt-5 font-display-pixel text-[clamp(1.1rem,4.2vw,1.85rem)] text-[var(--gf-ink)] leading-snug">
          {eventContent.respawn.heading}
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[var(--gf-ink-muted)]">
          {eventContent.respawn.subheading}
        </p>

        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="gf-voxel-scope">
            <HoldButton
              size="lg"
              radius={0}
              holdTime={1050}
              fillDirection="right"
              wave={false}
              backgroundColor="#1C243C"
              fillColor="#5DAE3B"
              textColor="#F4F7FF"
              fillTextColor="#090C16"
              doneLabel={eventContent.respawn.completedLabel}
              onHold={handleComplete}
              resetAfter={2500}
              className="min-h-[52px] border-2 border-[#090C16] font-sub-pixel text-base sm:text-lg font-bold uppercase tracking-wider shadow-[4px_4px_0_#090C16] px-7 py-3.5 cursor-pointer"
            >
              {launched ? eventContent.respawn.completedLabel : eventContent.respawn.holdLabel}
            </HoldButton>
          </div>

          <button
            type="button"
            onClick={() => openTermsModal(false)}
            className="inline-flex min-h-[44px] items-center font-sub-pixel text-base font-semibold text-[var(--gf-accent-cyan)] underline underline-offset-4 hover:text-[var(--gf-accent-gold)] transition-colors cursor-pointer"
          >
            {eventContent.respawn.fallbackLabel}
          </button>
        </div>
      </div>
    </section>
  );
}
