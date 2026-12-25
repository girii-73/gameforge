"use client";

import { useEffect, useRef, useState } from "react";
import MagicBento, { type MagicBentoItem } from "@/components/MagicBento";
import PixelCard from "@/components/PixelCard";
import { DiamondOreSpot } from "@/components/pixel/DiamondOreSpot";
import { PixelSkillIcon } from "@/components/pixel/PixelIcons";
import { ExpandableCopy } from "@/components/ui/ExpandableCopy";
import { LazyMount } from "@/components/ui/LazyMount";
import { eventContent, type SkillNode } from "@/content/event";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

function SkillCardBody({ tile }: { tile: SkillNode }) {
  return (
    <div
      className={`flex h-full w-full flex-col justify-between p-5 sm:p-6 ${
        tile.locked
          ? "bg-[var(--gf-surface-elevated)]/90 border border-dashed border-[#FCDB05]/50"
          : "bg-[var(--gf-surface)]"
      }`}
    >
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

        <h3 className="mt-4 font-sans text-xl sm:text-2xl font-bold text-[var(--gf-ink)]">
          {tile.title}
        </h3>

        <div className="mt-2">
          <ExpandableCopy
            shortText={tile.short}
            longText={tile.blurb}
            expandLabel={eventContent.worldInfo.expandLabel}
            collapseLabel={eventContent.worldInfo.collapseLabel}
            className="text-base leading-relaxed text-[var(--gf-ink-muted)]"
          />
        </div>
      </div>

      <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${tile.title} topics`}>
        {tile.tags.map((tag) => (
          <li
            key={tag}
            className="border border-[var(--gf-border-subtle)] bg-[var(--gf-bg)] px-2.5 py-0.5 font-sub-pixel text-xs text-[var(--gf-accent-cyan)]"
          >
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SkillTreeSection() {
  const { isTouch, isMobileViewport, reducedMotion } = useDeviceCapabilities();
  const [centeredId, setCenteredId] = useState<string | null>(null);
  const tileRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (!isTouch || reducedMotion) return;
    const entriesMap = new Map<Element, string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entriesMap.get(entry.target);
            if (id) setCenteredId(id);
          }
        }
      },
      { rootMargin: "-30% 0px -30% 0px", threshold: 0.35 }
    );

    Object.entries(tileRefs.current).forEach(([id, el]) => {
      if (el) {
        entriesMap.set(el, id);
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [isTouch, reducedMotion]);

  const items: MagicBentoItem[] = eventContent.skillTree.tiles.map((tile) => ({
    id: tile.id,
    content: (
      <div
        ref={(el) => {
          tileRefs.current[tile.id] = el;
        }}
        className="h-full w-full"
      >
        <PixelCard
          radius={0}
          colors={[tile.accentColor, "#FCDB05", "#4AEDD9"]}
          glowColor={tile.accentColor}
          gap={isMobileViewport ? 22 : 12}
          speed={isMobileViewport ? 14 : 22}
          pixelSize={isMobileViewport ? 4 : 3}
          shape="square"
          trigger={
            isTouch && centeredId === tile.id && !reducedMotion
              ? "always"
              : isTouch
              ? "click"
              : "hover"
          }
          noFocus={true}
          className="!w-full !h-full !min-h-[240px] !place-items-stretch !rounded-none !bg-transparent !shadow-none"
        >
          <SkillCardBody tile={tile} />
        </PixelCard>
      </div>
    ),
  }));

  return (
    <section
      id="skill-tree"
      className="relative bg-[var(--gf-bg)] px-4 py-14 sm:px-6 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#FCDB05] px-3 py-1 font-display-pixel text-[10px] text-[#090C16] shadow-[3px_3px_0_#090C16]">
            {eventContent.skillTree.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-[clamp(1rem,4vw,1.5rem)] text-[var(--gf-ink)] leading-snug">
            {eventContent.skillTree.heading}
          </h2>
          <p className="mt-2 font-sans text-base sm:text-lg text-[var(--gf-ink-muted)]">
            {eventContent.skillTree.subheading}
          </p>
        </div>

        <LazyMount minHeightClass="min-h-[580px]">
          {/* Mobile: light single-column stack without MagicBento JS cursor/tilt overhead */}
          {isMobileViewport ? (
            <div className="grid grid-cols-1 gap-4">
              {eventContent.skillTree.tiles.map((tile) => (
                <div
                  key={tile.id}
                  ref={(el) => {
                    tileRefs.current[tile.id] = el;
                  }}
                  className="pixel-panel overflow-hidden"
                >
                  <PixelCard
                    radius={0}
                    colors={[tile.accentColor, "#FCDB05", "#4AEDD9"]}
                    glowColor={tile.accentColor}
                    gap={24}
                    speed={14}
                    pixelSize={4}
                    shape="square"
                    trigger={centeredId === tile.id && !reducedMotion ? "always" : "click"}
                    noFocus={true}
                    className="!w-full !h-auto !min-h-[220px] !place-items-stretch !rounded-none !bg-transparent !shadow-none"
                  >
                    <SkillCardBody tile={tile} />
                  </PixelCard>
                </div>
              ))}
            </div>
          ) : (
            <div className="gf-voxel-scope">
              <MagicBento
                items={items}
                columns={3}
                rowHeight={276}
                gap={16}
                radius={0}
                theme="dark"
                glowColor="#5DAE3B"
                enableBorderGlow={!isTouch}
                enableSpotlight={!isTouch}
                enableStars={false}
                enableTilt={false}
                enableMagnetism={false}
                clickEffect={!isTouch}
                disableAnimations={reducedMotion}
                className="!auto-rows-[minmax(240px,auto)] [&_.magic-bento\_\_card]:border-2 [&_.magic-bento\_\_card]:border-[var(--gf-border-frame)] [&_.magic-bento\_\_card]:shadow-[4px_4px_0_var(--gf-border-frame)] [&_.magic-bento\_\_card]:!bg-transparent [&_.magic-bento\_\_card>div]:!p-0"
              />
            </div>
          )}
        </LazyMount>
      </div>

      {/* Hidden Diamond Ore #4 */}
      <DiamondOreSpot diamondId="skill-tree" className="absolute right-3 bottom-3" />
    </section>
  );
}
