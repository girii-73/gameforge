"use client";

import TiltedCard from "@/components/TiltedCard";
import { PixelSilhouettePortrait } from "@/components/pixel/PixelIcons";
import { eventContent } from "@/content/event";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

export function MentorSection() {
  const { isTouch, reducedMotion } = useDeviceCapabilities();

  return (
    <section
      id="mentor"
      className="relative bg-[var(--gf-bg)] px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#5DAE3B] px-3 py-1 font-display-pixel text-[10px] text-[#090C16] shadow-[3px_3px_0_#090C16]">
            {eventContent.mentor.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-[clamp(1rem,4vw,1.5rem)] text-[var(--gf-ink)] leading-snug">
            {eventContent.mentor.heading}
          </h2>
          <p className="mt-2 font-sans text-base sm:text-lg text-[var(--gf-ink-muted)]">
            {eventContent.mentor.subheading}
          </p>
        </div>

        <div className="pixel-panel grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 p-6 sm:p-8 bg-[var(--gf-surface)] items-center">
          {/* Locked Pixel Silhouette Card */}
          <div className="md:col-span-5 flex justify-center gf-voxel-scope">
            <div className="w-[220px] sm:w-[240px]">
              <TiltedCard
                altText={eventContent.mentor.title}
                captionText={eventContent.mentor.lockedTag}
                containerHeight="240px"
                containerWidth="240px"
                imageHeight="240px"
                imageWidth="240px"
                radius={0}
                rotateAmplitude={isTouch || reducedMotion ? 0 : 8}
                scaleOnHover={isTouch || reducedMotion ? 1 : 1.02}
                glare={isTouch ? 0 : 0.18}
                shadow={0}
                showTooltip={false}
                displayOverlayContent={true}
                overlayContent={
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 border-2 border-[#090C16] bg-[#0E1220]/95 px-2 py-1 text-center font-display-pixel text-[9px] text-[#FCDB05]">
                    {eventContent.mentor.lockedTag}
                  </div>
                }
                className="mx-auto"
              >
                <div className="h-full w-full border-2 border-[#090C16] bg-[#111626] p-3">
                  <PixelSilhouettePortrait className="h-full w-full" />
                </div>
              </TiltedCard>
            </div>
          </div>

          {/* Teaser Copy */}
          <div className="md:col-span-7 flex flex-col justify-center">
            <span className="inline-block self-start border border-[#090C16] bg-[#1C243C] px-2.5 py-1 font-display-pixel text-[9px] text-[#4AEDD9]">
              {eventContent.mentor.subtitle}
            </span>

            <h3 className="mt-3 font-sans text-2xl sm:text-3xl font-bold text-[var(--gf-ink)]">
              {eventContent.mentor.title}
            </h3>

            <p className="mt-3 font-sans text-base leading-relaxed text-[var(--gf-ink-muted)]">
              {eventContent.mentor.note}
            </p>

            <ul
              className="mt-5 flex flex-wrap gap-2"
              aria-label="Day 1 focus areas"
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
