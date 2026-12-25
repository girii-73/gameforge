"use client";

import Image from "next/image";
import TiltedCard from "@/components/TiltedCard";
import { PixelSilhouettePortrait, PixelSocialIcon } from "@/components/pixel/PixelIcons";
import { eventContent } from "@/content/event";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

export function MentorSection() {
  const { isTouch, reducedMotion } = useDeviceCapabilities();

  return (
    <section
      id="mentors"
      className="relative bg-[var(--gf-bg)] px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#5DAE3B] px-3 py-1 font-display-pixel text-[10px] text-[#090C16] shadow-[3px_3px_0_#090C16]">
            {eventContent.mentors.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-[clamp(1rem,4vw,1.5rem)] text-[var(--gf-ink)] leading-snug">
            {eventContent.mentors.heading}
          </h2>
          <p className="mt-2 font-sans text-base sm:text-lg text-[var(--gf-ink-muted)]">
            {eventContent.mentors.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {eventContent.mentors.items.map((mentor) => (
            <article
              key={mentor.slug}
              className="pixel-panel flex flex-col items-center justify-between gap-6 p-6 sm:p-8 bg-[var(--gf-surface)] text-center"
            >
              <div className="flex flex-col items-center w-full">
                {/* Portrait Tile with TiltedCard */}
                <div className="gf-voxel-scope w-[210px] sm:w-[228px]">
                  <TiltedCard
                    altText={mentor.name}
                    captionText={mentor.photo ? mentor.name : eventContent.mentors.photoComingSoon}
                    containerHeight="220px"
                    containerWidth="220px"
                    imageHeight="220px"
                    imageWidth="220px"
                    radius={0}
                    rotateAmplitude={isTouch || reducedMotion ? 0 : 8}
                    scaleOnHover={isTouch || reducedMotion ? 1 : 1.02}
                    glare={isTouch ? 0 : 0.18}
                    shadow={0}
                    showTooltip={false}
                    displayOverlayContent={!mentor.photo}
                    overlayContent={
                      !mentor.photo ? (
                        <div className="absolute top-2.5 right-2.5 border-2 border-[#090C16] bg-[#0E1220]/95 px-2 py-1 font-display-pixel text-[8px] text-[#FCDB05]">
                          {eventContent.mentors.photoComingSoon}
                        </div>
                      ) : undefined
                    }
                    className="mx-auto"
                  >
                    <div className="relative h-full w-full border-2 border-[#090C16] bg-[#111626] p-3 overflow-hidden">
                      {mentor.photo ? (
                        <Image
                          src={mentor.photo}
                          alt={mentor.name}
                          fill
                          sizes="220px"
                          className="object-cover"
                        />
                      ) : (
                        <PixelSilhouettePortrait className="h-full w-full" />
                      )}
                    </div>
                  </TiltedCard>
                </div>

                <h3 className="mt-5 font-sans text-2xl font-bold text-[var(--gf-ink)]">
                  {mentor.name}
                </h3>

                <p className="mt-1.5 font-sans text-base font-semibold text-[var(--gf-accent-cyan)]">
                  {mentor.role}
                </p>

                {mentor.bio && (
                  <p className="mt-3 max-w-sm font-sans text-sm sm:text-base leading-relaxed text-[var(--gf-ink-muted)]">
                    {mentor.bio}
                  </p>
                )}
              </div>

              {mentor.linkHref && mentor.linkLabel && (
                <div className="pt-2">
                  <a
                    href={mentor.linkHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pixel-btn pixel-btn-diamond inline-flex min-h-[44px] items-center gap-2 px-4 py-2.5 text-sm"
                  >
                    {mentor.linkPlatform && (
                      <PixelSocialIcon icon={mentor.linkPlatform} className="w-4 h-4" />
                    )}
                    <span>{mentor.linkLabel}</span>
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
