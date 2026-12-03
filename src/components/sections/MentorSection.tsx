"use client";

import TiltedCard from "@/components/TiltedCard";
import { PixelAvatarPortrait } from "@/components/pixel/PixelIcons";
import { eventContent } from "@/content/event";

export function MentorSection() {
  const hasPhoto = Boolean(eventContent.mentor.photoUrl);

  return (
    <section
      id="mentor"
      className="relative bg-[#0E1220] px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#5DAE3B] px-3 py-1 font-display-pixel text-[10px] text-[#090C16] shadow-[3px_3px_0_#090C16]">
            {eventContent.mentor.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-lg sm:text-2xl text-[#F4F7FF] leading-relaxed">
            {eventContent.mentor.heading}
          </h2>
          <p className="mt-2 font-sub-pixel text-base sm:text-lg text-[#B8C3DC]">
            {eventContent.mentor.subheading}
          </p>
        </div>

        <div className="pixel-panel grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 p-6 sm:p-8 bg-[#151B2E] items-center">
          {/* Photo Slot with TiltedCard */}
          <div className="md:col-span-5 flex justify-center gf-voxel-scope">
            <TiltedCard
              imageSrc={hasPhoto ? eventContent.mentor.photoUrl : undefined}
              altText={eventContent.mentor.photoAlt}
              captionText={eventContent.mentor.name}
              containerHeight="280px"
              containerWidth="100%"
              imageHeight="280px"
              imageWidth="260px"
              radius={0}
              rotateAmplitude={10}
              scaleOnHover={1.03}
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
              {!hasPhoto && (
                <div className="h-full w-full border-2 border-[#090C16] bg-[#1C243C] p-3">
                  <PixelAvatarPortrait className="h-full w-full" />
                </div>
              )}
            </TiltedCard>
          </div>

          {/* Bio & Topics */}
          <div className="md:col-span-7 flex flex-col justify-center">
            <h3 className="font-sub-pixel text-2xl sm:text-3xl font-bold text-[#F4F7FF]">
              {eventContent.mentor.name}
            </h3>
            <p className="mt-1 font-sub-pixel text-base sm:text-lg font-bold text-[#4AEDD9]">
              {eventContent.mentor.role}
            </p>
            <p className="mt-0.5 text-sm text-[#FCDB05]">
              {eventContent.mentor.affiliation}
            </p>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#B8C3DC]">
              {eventContent.mentor.bio}
            </p>

            <ul
              className="mt-5 flex flex-wrap gap-2"
              aria-label="Day 1 mentor topics"
            >
              {eventContent.mentor.topics.map((topic) => (
                <li
                  key={topic}
                  className="border-2 border-[#090C16] bg-[#1C243C] px-3 py-1 font-sub-pixel text-xs sm:text-sm font-bold text-[#77D952]"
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
