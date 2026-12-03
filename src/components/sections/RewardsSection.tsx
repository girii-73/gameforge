"use client";

import GlareHover from "@/components/GlareHover";
import { PixelChestIcon } from "@/components/pixel/PixelIcons";
import { eventContent } from "@/content/event";

export function RewardsSection() {
  if (!eventContent.rewards.showRewards) {
    return null;
  }

  return (
    <section
      id="rewards"
      className="relative bg-[#111626] px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#FCDB05] px-3 py-1 font-display-pixel text-[10px] text-[#090C16] shadow-[3px_3px_0_#090C16]">
            {eventContent.rewards.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-lg sm:text-2xl text-[#F4F7FF] leading-relaxed">
            {eventContent.rewards.heading}
          </h2>
          <p className="mt-2 font-sub-pixel text-base sm:text-lg text-[#B8C3DC]">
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

            return (
              <div key={chest.tier} className="gf-voxel-scope flex">
                <GlareHover
                  width="100%"
                  height="100%"
                  background="#151B2E"
                  borderRadius="0px"
                  borderColor={borderHex}
                  glareColor={borderHex}
                  glareOpacity={0.32}
                  glareSize={280}
                  variant="streak"
                  mode="hover"
                  className="border-2 shadow-[4px_4px_0_#090C16] !place-items-stretch"
                >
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

                      <h3 className="font-sub-pixel text-xl font-bold text-[#F4F7FF]">
                        {chest.title}
                      </h3>
                      <p className="mt-2 text-sm sm:text-base font-medium text-[#4AEDD9]">
                        {chest.reward}
                      </p>
                    </div>

                    <p className="mt-4 border-t-2 border-[#263152] pt-3 text-xs sm:text-sm text-[#B8C3DC]">
                      {chest.note}
                    </p>
                  </div>
                </GlareHover>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
