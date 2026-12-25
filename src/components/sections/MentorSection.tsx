"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import SpotlightCard from "@/components/SpotlightCard";
import TiltedCard from "@/components/TiltedCard";
import { DiamondOreSpot } from "@/components/pixel/DiamondOreSpot";
import {
  PixelExternalLinkIcon,
  PixelSilhouettePortrait,
  PixelSocialIcon,
} from "@/components/pixel/PixelIcons";
import { eventContent, type MentorProfile, type MentorStudioCard } from "@/content/event";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

function resolvePublicPhotoPath(rawPath: string | null | undefined): string | null {
  if (!rawPath) return null;
  const trimmed = rawPath.trim();
  if (!trimmed) return null;
  return trimmed.replace(/^\/?public\//, "/");
}

function MentorPortrait({
  mentor,
  isTouch,
  reducedMotion,
}: {
  mentor: MentorProfile;
  isTouch: boolean;
  reducedMotion: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const src = resolvePublicPhotoPath(mentor.photo);
  const showFallback = !src || failed;
  const altText = `${mentor.name} — ${mentor.role}`;

  return (
    <div className="gf-voxel-scope w-[208px] sm:w-[224px]">
      <TiltedCard
        altText={altText}
        captionText={showFallback ? eventContent.mentors.photoComingSoon : mentor.name}
        containerHeight="280px"
        containerWidth="224px"
        imageHeight="280px"
        imageWidth="224px"
        radius={0}
        rotateAmplitude={isTouch || reducedMotion ? 0 : 8}
        scaleOnHover={isTouch || reducedMotion ? 1 : 1.02}
        glare={isTouch ? 0 : 0.18}
        shadow={0}
        showTooltip={false}
        displayOverlayContent={showFallback}
        overlayContent={
          showFallback ? (
            <div className="absolute top-2.5 right-2.5 border-2 border-[#090C16] bg-[#0E1220]/95 px-2 py-1 font-display-pixel text-[8px] text-[#FCDB05]">
              {eventContent.mentors.photoComingSoon}
            </div>
          ) : undefined
        }
        className="mx-auto max-w-full"
      >
        <div className="relative aspect-[4/5] h-full w-full border-4 border-[#090C16] bg-[#111626] shadow-[4px_4px_0_#090C16] overflow-hidden">
          {!showFallback && src ? (
            <Image
              src={src}
              alt={altText}
              fill
              sizes="(max-width: 767px) 224px, 240px"
              onError={() => setFailed(true)}
              className="object-cover object-top"
            />
          ) : (
            <div className="h-full w-full p-3">
              <PixelSilhouettePortrait className="h-full w-full" />
            </div>
          )}
        </div>
      </TiltedCard>
    </div>
  );
}

function PixelSpotlightWrapper({
  children,
  useSpotlight,
}: {
  children: ReactNode;
  useSpotlight: boolean;
}) {
  if (!useSpotlight) {
    return (
      <div className="pixel-panel w-full flex flex-col md:min-h-[196px] bg-[var(--gf-surface)] transition-transform duration-200 active:scale-[0.98]">
        {children}
      </div>
    );
  }

  return (
    <SpotlightCard
      spotlightColor="#4AEDD9"
      intensity={0.18}
      spotlightSize={260}
      borderGlow={0.8}
      flare={false}
      className="pixel-panel w-full flex flex-col md:min-h-[196px] !rounded-none !p-0 !bg-[var(--gf-surface)] !shadow-[4px_4px_0_var(--gf-border-frame)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.99]"
    >
      {children}
    </SpotlightCard>
  );
}

function MentorLinkCard({
  card,
  useSpotlight,
}: {
  card: MentorStudioCard;
  useSpotlight: boolean;
}) {
  const hasUrl = Boolean(card.url && card.url.trim().length > 0);

  const innerContent = (
    <div className="flex h-full flex-col justify-between gap-4 p-5 sm:p-6 text-left">
      <div className="space-y-1.5">
        <div className="flex items-start justify-between gap-3">
          {card.logo && (
            <Image
              src={card.logo}
              alt={`${card.name} logo`}
              width={32}
              height={32}
              className="pixelated shrink-0 object-contain"
            />
          )}
          <h4 className="font-sans text-lg font-bold text-[var(--gf-accent-gold)] leading-snug">
            {card.name}
          </h4>
        </div>

        <p className="font-sans text-sm font-medium text-[var(--gf-accent-cyan)] leading-relaxed">
          {card.line}
        </p>

        {card.description && (
          <p className="pt-1 font-sans text-sm leading-relaxed text-[var(--gf-ink-muted)]">
            {card.description}
          </p>
        )}
      </div>

      <div className="pt-1">
        {hasUrl ? (
          <span className="pixel-btn pixel-btn-diamond inline-flex min-h-[44px] items-center gap-2 px-4 py-2 text-xs">
            <span>{card.buttonLabel}</span>
            <PixelExternalLinkIcon className="w-3.5 h-3.5" />
          </span>
        ) : (
          <button
            type="button"
            disabled
            className="pixel-btn pixel-btn-stone inline-flex min-h-[44px] items-center gap-2 px-4 py-2 text-xs opacity-60 cursor-not-allowed"
          >
            <span>{card.disabledLabel}</span>
          </button>
        )}
      </div>
    </div>
  );

  return (
    <PixelSpotlightWrapper useSpotlight={useSpotlight}>
      {hasUrl ? (
        <a
          href={card.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={card.ariaLabel}
          className="flex flex-1 h-full w-full flex-col focus-visible:outline-2 focus-visible:outline-[#FCDB05] focus-visible:outline-offset-2 transition-transform duration-150 active:scale-[0.98]"
        >
          {innerContent}
        </a>
      ) : (
        <div className="flex flex-1 h-full w-full flex-col">{innerContent}</div>
      )}
    </PixelSpotlightWrapper>
  );
}

export function MentorSection() {
  const { isTouch, reducedMotion } = useDeviceCapabilities();
  const useSpotlight = !isTouch && !reducedMotion;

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

        {/* Desktop: 2 side-by-side columns (mentor top, website card bottom). Mobile: mentor 1, card 1, mentor 2, card 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {eventContent.mentors.items.map((mentor) => (
            <div key={mentor.slug} className="flex flex-col gap-4 h-full">
              <article className="pixel-panel flex flex-1 flex-col items-center justify-between gap-5 p-6 sm:p-8 bg-[var(--gf-surface)] text-center">
                <div className="flex flex-col items-center w-full">
                  <MentorPortrait
                    mentor={mentor}
                    isTouch={isTouch}
                    reducedMotion={reducedMotion}
                  />

                  <h3 className="mt-5 font-sans text-2xl font-bold text-[var(--gf-ink)]">
                    {mentor.name}
                  </h3>

                  <p className="mt-1.5 max-w-xs font-sans text-sm sm:text-base font-semibold text-[var(--gf-accent-cyan)] leading-snug">
                    {mentor.role}
                  </p>

                  {mentor.bio && (
                    <p className="mt-3 max-w-sm font-sans text-sm sm:text-base leading-relaxed text-[var(--gf-ink-muted)]">
                      {mentor.bio}
                    </p>
                  )}
                </div>

                {mentor.linkHref && mentor.linkLabel && (
                  <div className="w-full flex justify-center pt-1">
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

              <MentorLinkCard card={mentor.studioCard} useSpotlight={useSpotlight} />
            </div>
          ))}
        </div>
      </div>

      {/* Hidden Diamond Ore #6 */}
      <DiamondOreSpot diamondId="mentors" className="absolute right-3 bottom-3" />
    </section>
  );
}
