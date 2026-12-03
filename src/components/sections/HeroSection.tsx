"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import Counter from "@/components/Counter";
import DecryptedText from "@/components/DecryptedText";
import RotatingText from "@/components/RotatingText";
import StarBorder from "@/components/StarBorder";
import TextType from "@/components/TextType";
import { IsometricVoxelBlock } from "@/components/pixel/PixelIcons";
import { eventContent } from "@/content/event";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

const PixelBlast = dynamic(() => import("@/components/PixelBlast"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 pixel-dither-fallback" aria-hidden="true" />,
});

interface CountdownValues {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLive: boolean;
}

/**
 * Parses an ISO date string strictly in Asia/Kolkata (+05:30) if no explicit
 * offset is provided, so the countdown is never computed against the visitor's
 * local timezone.
 */
function getKolkataTargetMs(iso: string): number {
  const hasExplicitZone = /(?:Z|[+-]\d{2}:\d{2})$/i.test(iso.trim());
  const normalized = hasExplicitZone ? iso.trim() : `${iso.trim()}+05:30`;
  const parsed = Date.parse(normalized);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function computeCountdown(targetMs: number): CountdownValues {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isLive: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, isLive: false };
}

export function HeroSection() {
  const { allowWebGL, reducedMotion } = useDeviceCapabilities();
  const [countdown, setCountdown] = useState<CountdownValues>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isLive: false,
  });

  useEffect(() => {
    const targetMs = getKolkataTargetMs(eventContent.hero.countdown.targetIso);
    if (!targetMs) return;

    const update = () => setCountdown(computeCountdown(targetMs));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { key: "days", label: eventContent.hero.countdown.units.days, value: countdown.days },
    { key: "hours", label: eventContent.hero.countdown.units.hours, value: countdown.hours },
    { key: "minutes", label: eventContent.hero.countdown.units.minutes, value: countdown.minutes },
    { key: "seconds", label: eventContent.hero.countdown.units.seconds, value: countdown.seconds },
  ];

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[calc(100svh-1.75rem)] w-full items-center justify-center overflow-hidden bg-[#0E1220] px-4 pt-28 pb-16 sm:px-6 lg:pt-32"
    >
      {/* Background: WebGL PixelBlast on desktop, static CSS dither fallback on mobile/low-power/reduced-motion */}
      <div className="pointer-events-none absolute inset-0 -z-20">
        {allowWebGL ? (
          <PixelBlast
            variant="square"
            pixelSize={5}
            patternScale={3}
            patternDensity={0.85}
            color="#5DAE3B"
            accentColor="#4AEDD9"
            speed={0.45}
            edgeFade={0.25}
            enableRipples={true}
            twinkle={0.25}
            transparent={false}
          />
        ) : (
          <div className="h-full w-full pixel-dither-fallback" aria-hidden="true" />
        )}
      </div>

      {/* Vignette contrast scrim for WCAG AA text legibility */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(14,18,32,0.58)_0%,rgba(14,18,32,0.88)_65%,#0E1220_100%)]"
        aria-hidden="true"
      />

      {/* Floating CSS-only isometric voxel blocks */}
      <IsometricVoxelBlock
        size={48}
        topColor="#5DAE3B"
        leftColor="#7A4B2A"
        rightColor="#57331A"
        className={`hidden md:block absolute top-28 left-[8%] ${reducedMotion ? "" : "animate-voxel-bob"}`}
      />
      <IsometricVoxelBlock
        size={38}
        topColor="#4AEDD9"
        leftColor="#1EA697"
        rightColor="#126E64"
        className={`hidden md:block absolute top-36 right-[10%] ${reducedMotion ? "" : "animate-voxel-bob-slow"}`}
      />
      <IsometricVoxelBlock
        size={42}
        topColor="#FCDB05"
        leftColor="#B38F00"
        rightColor="#7A6000"
        className={`hidden lg:block absolute bottom-20 left-[12%] ${reducedMotion ? "" : "animate-voxel-bob-slow"}`}
      />
      <IsometricVoxelBlock
        size={34}
        topColor="#F97316"
        leftColor="#C0392B"
        rightColor="#882319"
        className={`hidden lg:block absolute bottom-24 right-[12%] ${reducedMotion ? "" : "animate-voxel-bob"}`}
      />

      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        {/* Format Chips */}
        <ul className="mb-5 flex flex-wrap items-center justify-center gap-2.5" aria-label="Event format highlights">
          {eventContent.hero.chips.map((chip) => (
            <li
              key={chip}
              className="border-2 border-[#090C16] bg-[#151B2E]/95 px-3 py-1 font-sub-pixel text-xs sm:text-sm font-bold uppercase tracking-wider text-[#4AEDD9] shadow-[3px_3px_0_#090C16]"
            >
              {chip}
            </li>
          ))}
        </ul>

        {/* Wordmark + Tilted Yellow Splash Text */}
        <div className="relative inline-flex flex-col items-center max-w-full">
          <h1 className="font-display-pixel text-[clamp(1.45rem,6vw,4rem)] leading-tight text-[#F4F7FF] drop-shadow-[0_4px_0_#090C16]">
            <DecryptedText
              text={eventContent.hero.wordmark}
              animateOn="view"
              sequential={true}
              revealDirection="start"
              speed={45}
              maxIterations={10}
              scrambleColor="#4AEDD9"
              className="text-[#F4F7FF]"
              encryptedClassName="text-[#5DAE3B]"
            />
          </h1>

          {/* Tilted yellow splash text beside logo on desktop, tidy badge below on narrow screens */}
          <div
            className="mt-3 sm:mt-0 sm:absolute sm:-right-8 sm:-top-5 lg:-right-28 lg:-top-6 sm:rotate-[-8deg] z-10 pointer-events-none"
            aria-label="Game dev humor splash text"
          >
            <div className="inline-block border-2 border-[#090C16] bg-[#151B2E]/90 px-2.5 py-1 shadow-[3px_3px_0_#090C16]">
              <RotatingText
                texts={[...eventContent.hero.splashTexts]}
                rotationInterval={3000}
                effect="drop"
                mainClassName="font-sub-pixel text-xs sm:text-sm font-bold text-[#FCDB05] justify-center"
                splitBy="words"
                staggerDuration={0.02}
              />
            </div>
          </div>
        </div>

        {/* Location line */}
        <p className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 border-b-2 border-[#5DAE3B] pb-1 font-sub-pixel text-sm sm:text-base font-semibold text-[#F4F7FF]">
          <span className="inline-block h-2.5 w-2.5 bg-[#5DAE3B]" aria-hidden="true" />
          <span>{eventContent.hero.locationLine}</span>
        </p>

        {/* Typing Subheadline */}
        <div className="mt-5 min-h-[2.4rem] font-sub-pixel text-xl sm:text-2xl md:text-3xl font-bold text-[#4AEDD9]">
          <TextType
            text={[...eventContent.hero.typingLines]}
            typingSpeed={55}
            deletingSpeed={35}
            pauseDuration={1800}
            cursorStyle="block"
            cursorCharacter="█"
            cursorColor="#FCDB05"
            textColors={["#4AEDD9", "#77D952", "#FCDB05"]}
          />
        </div>

        {/* Day 1 Asia/Kolkata Countdown */}
        <div className="mt-7 w-full max-w-xl" aria-label={eventContent.hero.countdown.label}>
          <p className="mb-2.5 font-sub-pixel text-xs uppercase tracking-widest text-[#B8C3DC]">
            {countdown.isLive ? eventContent.hero.countdown.liveLabel : eventContent.hero.countdown.label}
          </p>

          <div className="grid grid-cols-4 gap-2 sm:gap-3.5">
            {units.map((unit) => (
              <div
                key={unit.key}
                className="pixel-panel flex flex-col items-center justify-center px-2 py-3 sm:py-4 bg-[#151B2E]/95"
              >
                <div className="font-display-pixel text-[#FCDB05]">
                  <Counter
                    value={unit.value}
                    minDigits={2}
                    fontSize="clamp(16px, 4.2vw, 26px)"
                    fontWeight={700}
                    textColor="#FCDB05"
                    padding={2}
                    gap={1}
                    fade={0}
                  />
                </div>
                <span className="mt-1.5 font-sub-pixel text-[11px] sm:text-xs font-bold tracking-widest text-[#B8C3DC]">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Hero CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <div className="gf-voxel-scope">
            <StarBorder
              as="a"
              href={eventContent.hero.primaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              color="#FCDB05"
              trailColor="#5DAE3B"
              backgroundColor="#5DAE3B"
              textColor="#090C16"
              borderColor="#090C16"
              radius={0}
              thickness={2}
              duration={4}
              className="pixel-btn pixel-btn-grass px-7 py-3.5 text-base font-bold"
            >
              {eventContent.hero.primaryCta.label}
            </StarBorder>
          </div>

          <a
            href={eventContent.hero.secondaryCta.href}
            className="pixel-btn pixel-btn-stone px-7 py-3.5 text-base"
          >
            {eventContent.hero.secondaryCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
