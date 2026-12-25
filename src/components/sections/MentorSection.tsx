"use client";

import Image from "next/image";
import { useState } from "react";
import { DiamondOreSpot } from "@/components/pixel/DiamondOreSpot";
import { PixelExternalLinkIcon, PixelSilhouettePortrait } from "@/components/pixel/PixelIcons";
import { eventContent, type MentorProfile } from "@/content/event";

function resolvePublicPhotoPath(rawPath: string | null | undefined): string | null {
  if (!rawPath) return null;
  const trimmed = rawPath.trim();
  if (!trimmed) return null;
  return trimmed.replace(/^\/?public\//, "/");
}

function MentorPortrait({ mentor }: { mentor: MentorProfile }) {
  const [failed, setFailed] = useState(false);
  const src = resolvePublicPhotoPath(mentor.photo);
  const showFallback = !src || failed;
  const altText = `${mentor.name} — ${mentor.role}`;

  return (
    <div className="relative aspect-[4/5] w-[208px] sm:w-[224px] max-w-full shrink-0 border-4 border-[#090C16] bg-[#111626] shadow-[4px_4px_0_#090C16] overflow-hidden">
      {!showFallback && src ? (
        <Image
          src={src}
          alt={altText}
          fill
          sizes="(max-width: 767px) 208px, 224px"
          style={{ objectPosition: mentor.photoPosition }}
          onError={() => setFailed(true)}
          className="object-cover"
        />
      ) : (
        <>
          <div className="h-full w-full p-3">
            <PixelSilhouettePortrait className="h-full w-full" />
          </div>
          <div className="absolute top-2.5 right-2.5 border-2 border-[#090C16] bg-[#0E1220]/95 px-2 py-1 font-display-pixel text-[8px] text-[#FCDB05]">
            {eventContent.mentors.photoComingSoon}
          </div>
        </>
      )}
    </div>
  );
}

export function MentorSection() {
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
              className="pixel-panel flex h-full flex-col items-center p-6 sm:p-8 bg-[var(--gf-surface)] text-center transition-transform duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] [@media(hover:hover)]:hover:-translate-y-1 active:scale-[0.99]"
            >
              <MentorPortrait mentor={mentor} />

              <h3 className="mt-5 font-sans text-2xl font-bold text-[var(--gf-ink)]">
                {mentor.name}
              </h3>

              <p className="mt-2 max-w-xs font-sans text-sm sm:text-base font-semibold text-[var(--gf-accent-cyan)] leading-snug">
                {mentor.role}
              </p>

              {mentor.bio && (
                <p className="mt-3 max-w-sm font-sans text-sm sm:text-base leading-relaxed text-[var(--gf-ink-muted)]">
                  {mentor.bio}
                </p>
              )}

              <div className="mt-auto pt-6 w-full flex justify-center">
                <a
                  href={mentor.workLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${mentor.workLink.fullName} website (opens in a new tab)`}
                  className="pixel-btn pixel-btn-diamond inline-flex min-h-[44px] w-full max-w-[260px] items-center justify-center gap-2 px-5 py-2.5 text-sm"
                >
                  <span>{mentor.workLink.label}</span>
                  <PixelExternalLinkIcon className="w-4 h-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Hidden Diamond Ore #6 */}
      <DiamondOreSpot diamondId="mentors" className="absolute right-3 bottom-3" />
    </section>
  );
}
