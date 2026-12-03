"use client";

import Image from "next/image";
import TiltedCard from "@/components/TiltedCard";
import { PixelAvatarPortrait } from "@/components/pixel/PixelIcons";
import { ExpandableCopy } from "@/components/ui/ExpandableCopy";
import { eventContent } from "@/content/event";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

export function MentorSection() {
  const { isTouch, reducedMotion } = useDeviceCapabilities();
  const hasPhoto = Boolean(eventContent.mentor.photoUrl);

  return (
    <section
      id="mentor"
      className="relative bg-[var(--gf-bg)] px-4 py-14 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#5DAE3B] px-3 py-1 font-display-pixel text-[10px] text-[#090C16] shadow-[3px_3px_0_#090C16]">
            {eventContent.mentor.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-[clamp(1rem,4vw,1.5rem)] text-[var(--gf-ink)] leading-snug">
            {eventContent.mentor.heading}
          </h2>
          <p className="mt-2 font-sub-pixel text-base sm:text-lg text-[var(--gf-ink-muted)]">
            {eventContent.mentor.subheading}
          </p>
        </div>

        <div className="pixel-panel grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 p-5 sm:p-8 bg-[var(--gf-surface)] items-center">
          {/* Photo Slot with TiltedCard on desktop, press-scale on touch */}
          <div className="md:col-span-5 flex justify-center gf-voxel-scope">
            <div className="w-[260px] transition-transform duration-200 active:scale-[0.98]">
              <TiltedCard
                altText={eventContent.mentor.photoAlt}
                captionText={eventContent.mentor.name}
                containerHeight="280px"
                containerWidth="260px"
                imageHeight="280px"
                imageWidth="260px"
                radius={0}
                rotateAmplitude={isTouch || reducedMotion ? 0 : 10}
                scaleOnHover={isTouch || reducedMotion ? 1 : 1.03}
                glare={isTouch ? 0 : 0.25}
                shadow={0}
                showTooltip={false}
                displayOverlayContent={!hasPhoto}
                overlayContent={
                  !hasPhoto ? (
                    <div className="absolute bottom-2 left-2 right-2 border-2 border-[#090C16] bg-[#0E1220]/90 px-2 py-1 text-center font-display-pixel text-[9px] text-[#FCDB05]">
                      {eventContent.mentor.photoPlaceholderBadge}
                    </div>
                  ) : undefined
                }
                className="mx-auto"
              >
                {hasPhoto ? (
                  <div className="relative h-full w-full border-2 border-[#090C16] bg-[#1C243C]">
                    <Image
                      src={eventContent.mentor.photoUrl}
                      alt={eventContent.mentor.photoAlt}
                      fill
                      sizes="(max-width: 768px) 260px, 320px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="h-full w-full border-2 border-[#090C16] bg-[#1C243C] p-3">
                    <PixelAvatarPortrait className="h-full w-full" />
                  </div>
                )}
              </TiltedCard>
            </div>
          </div>

          {/* Bio & Topics */}
          <div className="md:col-span-7 flex flex-col justify-center">
            <h3 className="font-sub-pixel text-2xl sm:text-3xl font-bold text-[var(--gf-ink)]">
              {eventContent.mentor.name}
            </h3>
            <p className="mt-1 font-sub-pixel text-base sm:text-lg font-bold text-[var(--gf-accent-cyan)]">
              {eventContent.mentor.role}
            </p>
            <p className="mt-0.5 text-sm text-[var(--gf-accent-gold)]">
              {eventContent.mentor.affiliation}
            </p>

            <div className="mt-4">
              <ExpandableCopy
                shortText={eventContent.mentor.shortBio}
                longText={eventContent.mentor.bio}
                expandLabel={eventContent.worldInfo.expandLabel}
                collapseLabel={eventContent.worldInfo.collapseLabel}
                className="text-base leading-relaxed text-[var(--gf-ink-muted)]"
              />
            </div>

            <ul
              className="mt-5 flex flex-wrap gap-2"
              aria-label="Day 1 mentor topics"
            >
              {eventContent.mentor.topics.map((topic) => (
                <li
                  key={topic}
                  className="border-2 border-[var(--gf-border-frame)] bg-[var(--gf-surface-elevated)] px-3 py-1 font-sub-pixel text-sm font-bold text-[var(--gf-accent-grass)]"
                >
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
