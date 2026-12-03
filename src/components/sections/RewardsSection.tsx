"use client";

import GlareHover from "@/components/GlareHover";
import { PixelChestIcon } from "@/components/pixel/PixelIcons";
import { eventContent } from "@/content/event";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

export function RewardsSection() {
  const { isTouch, reducedMotion } = useDeviceCapabilities();

  if (!eventContent.rewards.showRewards) {
    return null;
  }

  return (
    <section
      id="rewards"
      className="relative bg-[var(--gf-bg-alt)] px-4 py-14 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#FCDB05] px-3 py-1 font-display-pixel text-[10px] text-[#090C16] shadow-[3px_3px_0_#090C16]">
            {eventContent.rewards.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-[clamp(1rem,4vw,1.5rem)] text-[var(--gf-ink)] leading-snug">
            {eventContent.rewards.heading}
          </h2>
          <p className="mt-2 font-sub-pixel text-base sm:text-lg text-[var(--gf-ink-muted)]">
            {eventContent.rewards.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {eventContent.rewards.chests.map((chest) => {
            const borderHex =
              chest.accent === "gold"
                ? "#FCDB05"
                : chest.accent === "diamond"
                ? "#4AEDD9"
                : "#5DAE3B";

            const cardContent = (
              <div className="flex h-full w-full flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="px-2 py-1 font-display-pixel text-[9px] text-[#090C16]"
                      style={{ backgroundColor: borderHex }}
                    >
                      {chest.tier}
                    </span>
                  </div>

                  <div className="my-5 flex justify-center">
                    <div className="pixel-slot p-4">
                      <PixelChestIcon accent={chest.accent} className="w-14 h-14" />
                    </div>
                  </div>

                  <h3 className="font-sub-pixel text-xl font-bold text-[var(--gf-ink)]">
                    {chest.title}
                  </h3>
                  <p className="mt-2 text-base font-medium text-[var(--gf-accent-cyan)]">
                    {chest.reward}
                  </p>
                </div>

                <p className="mt-4 border-t-2 border-[var(--gf-border-subtle)] pt-3 text-sm text-[var(--gf-ink-muted)]">
                  {chest.note}
                </p>
              </div>
            );

            if (isTouch || reducedMotion) {
              return (
                <div
                  key={chest.tier}
                  className="pixel-panel flex bg-[var(--gf-surface)] transition-transform duration-200 active:scale-[0.98]"
                  style={{ borderColor: borderHex }}
                >
                  {cardContent}
                </div>
              );
            }

            return (
              <div key={chest.tier} className="gf-voxel-scope flex">
                <GlareHover
                  width="100%"
                  height="100%"
                  background="var(--gf-surface)"
                  borderRadius="0px"
                  borderColor={borderHex}
                  glareColor={borderHex}
                  glareOpacity={0.28}
                  glareSize={260}
                  variant="streak"
                  mode="hover"
                  className="border-2 shadow-[4px_4px_0_var(--gf-border-frame)] !place-items-stretch"
                >
                  {cardContent}
                </GlareHover>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
