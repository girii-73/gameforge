"use client";

import MagicBento, { type MagicBentoItem } from "@/components/MagicBento";
import PixelCard from "@/components/PixelCard";
import { PixelSkillIcon } from "@/components/pixel/PixelIcons";
import { eventContent } from "@/content/event";

export function SkillTreeSection() {
  const items: MagicBentoItem[] = eventContent.skillTree.tiles.map((tile) => ({
    id: tile.id,
    content: (
      <PixelCard
        radius={0}
        colors={[tile.accentColor, "#FCDB05", "#4AEDD9"]}
        glowColor={tile.accentColor}
        gap={10}
        speed={24}
        pixelSize={3}
        shape="square"
        trigger="hover"
        noFocus={true}
        className="!w-full !h-full !min-h-[250px] !place-items-stretch !rounded-none !bg-transparent !shadow-none"
      >
        <div className="flex h-full w-full flex-col justify-between p-5 sm:p-6 bg-[#151B2E]/90">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="pixel-slot grid h-12 w-12 shrink-0 place-items-center p-2">
                <PixelSkillIcon icon={tile.icon} className="w-8 h-8" />
              </div>
              <span
                className="border border-[#090C16] px-2 py-0.5 font-display-pixel text-[9px] text-[#090C16]"
                style={{ backgroundColor: tile.accentColor }}
              >
                {tile.xpBadge}
              </span>
            </div>

            <h3 className="mt-4 font-sub-pixel text-xl sm:text-2xl font-bold text-[#F4F7FF]">
              {tile.title}
            </h3>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#B8C3DC]">
              {tile.blurb}
            </p>
          </div>

          <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${tile.title} topics`}>
            {tile.tags.map((tag) => (
              <li
                key={tag}
                className="border border-[#2A3454] bg-[#0E1220] px-2.5 py-0.5 font-sub-pixel text-xs text-[#4AEDD9]"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </PixelCard>
    ),
  }));

  return (
    <section
      id="skill-tree"
      className="relative bg-[#0E1220] px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#FCDB05] px-3 py-1 font-display-pixel text-[10px] text-[#090C16] shadow-[3px_3px_0_#090C16]">
            {eventContent.skillTree.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-lg sm:text-2xl text-[#F4F7FF] leading-relaxed">
            {eventContent.skillTree.heading}
          </h2>
          <p className="mt-2 font-sub-pixel text-base sm:text-lg text-[#B8C3DC]">
            {eventContent.skillTree.subheading}
          </p>
        </div>

        <div className="gf-voxel-scope">
          <MagicBento
            items={items}
            columns={2}
            rowHeight={300}
            gap={16}
            radius={0}
            theme="dark"
            glowColor="#5DAE3B"
            enableBorderGlow={true}
            enableSpotlight={true}
            enableStars={false}
            enableTilt={false}
            enableMagnetism={false}
            clickEffect={true}
            className="!auto-rows-[minmax(280px,auto)] [&_.magic-bento\_\_card]:border-2 [&_.magic-bento\_\_card]:border-[#090C16] [&_.magic-bento\_\_card]:shadow-[4px_4px_0_#090C16] [&_.magic-bento\_\_card>div]:!p-0"
          />
        </div>
      </div>
    </section>
  );
}
