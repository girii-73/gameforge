"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useGameWorld } from "@/components/gamification/GameWorldContext";
import { IsometricVoxelBlock } from "@/components/pixel/PixelIcons";
import { eventContent } from "@/content/event";

const PixelBlast = dynamic(() => import("@/components/PixelBlast"), {
  ssr: false,
  loading: () => <div className="h-full w-full pixel-dither-fallback" aria-hidden="true" />,
});

const { countdown, typingLines, splashTexts } = eventContent.hero;
const targetMs = Date.parse(countdown.targetIso);

function Countdown() {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    let timer: number;
    const update = () => {
      const seconds = Math.max(0, Math.ceil((targetMs - Date.now()) / 1000));
      setRemaining(seconds);
      if (seconds > 0) timer = window.setTimeout(update, 1000);
    };
    const sync = () => {
      window.clearTimeout(timer);
      if (!document.hidden) update();
    };
    if (!Number.isFinite(targetMs)) return;
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  if (!Number.isFinite(targetMs) || remaining === 0) return null;
  const seconds = remaining ?? 0;
  const values = [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ];

  return (
    <div
      role="timer"
      aria-label={countdown.label}
      className="gf-countdown grid w-full grid-cols-4 gap-2 sm:gap-3"
    >
      {Object.values(countdown.units).map((unit, index) => (
        <div key={unit} className="gf-countdown-tile pixel-panel flex flex-col items-center justify-center">
          <span className="gf-countdown-digit font-display-pixel text-[var(--gf-accent-gold)] tabular-nums">
            {remaining === null ? "--" : String(values[index]).padStart(2, "0")}
          </span>
          <span className="gf-countdown-unit font-sub-pixel font-bold tracking-widest text-[var(--gf-ink-muted)]">
            {unit}
          </span>
        </div>
      ))}
    </div>
  );
}

function HeroPhrase({ lines }: { lines: readonly string[] }) {
  const { allowEffects } = useGameWorld();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!allowEffects) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && window.scrollY < window.innerHeight) {
        setIndex((prev) => (prev + 1) % lines.length);
      }
    }, 3200);
    return () => window.clearInterval(timer);
  }, [allowEffects, lines]);

  return <span>{lines[allowEffects ? index : 0]}</span>;
}

export function HeroSection() {
  const { theme, registerLogoTap, openTermsModal, allowEffects } = useGameWorld();
  const isDay = theme === "day";

  return (
    <section
      id="hero"
      className="gf-hero relative isolate w-full bg-[var(--gf-bg)]"
    >
      {/* Decorative backdrop wrapper clipped independently so hero content is never clipped */}
      <div className="pointer-events-none absolute inset-0 -z-20 overflow-hidden" aria-hidden="true">
        {allowEffects ? (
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
            twinkle={0.22}
            transparent={isDay}
            lightMode={isDay}
            dpr={1}
          />
        ) : (
          <div className="h-full w-full pixel-dither-fallback" aria-hidden="true" />
        )}

        {/* Vignette contrast scrim for WCAG AA legibility in both Night and Day themes */}
        <div
          className="absolute inset-0"
          style={{
            background: isDay
              ? "radial-gradient(circle at center, rgba(234,244,255,0.84) 0%, rgba(234,244,255,0.92) 70%, #EAF4FF 100%)"
              : "radial-gradient(circle at center, rgba(14,18,32,0.78) 0%, rgba(14,18,32,0.88) 65%, #0E1220 100%)",
          }}
        />

        {/* Floating CSS-only isometric voxel blocks (kept in outer margin bands, away from text & CTAs) */}
        <IsometricVoxelBlock
          size={48}
          topColor="#5DAE3B"
          leftColor="#7A4B2A"
          rightColor="#57331A"
          className={`hidden xl:block absolute top-28 left-[5%] ${allowEffects ? "animate-voxel-bob" : ""}`}
        />
        <IsometricVoxelBlock
          size={38}
          topColor="#4AEDD9"
          leftColor="#1EA697"
          rightColor="#126E64"
          className={`hidden xl:block absolute top-32 right-[5%] ${allowEffects ? "animate-voxel-bob-slow" : ""}`}
        />
        <IsometricVoxelBlock
          size={42}
          topColor="#FCDB05"
          leftColor="#B38F00"
          rightColor="#7A6000"
          className={`hidden xl:block absolute bottom-16 left-[7%] ${allowEffects ? "animate-voxel-bob-slow" : ""}`}
        />
        <IsometricVoxelBlock
          size={34}
          topColor="#F97316"
          leftColor="#C0392B"
          rightColor="#882319"
          className={`hidden xl:block absolute bottom-20 right-[7%] ${allowEffects ? "animate-voxel-bob" : ""}`}
        />
      </div>

      <div className="gf-hero-content">
        {/* Format Chips */}
        <ul
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
          aria-label="Event format highlights"
        >
          {eventContent.hero.chips.map((chip) => (
            <li
              key={chip}
              className="gf-hero-chip border-2 border-[var(--gf-border-frame)] bg-[var(--gf-surface)] font-sub-pixel font-bold uppercase tracking-wider text-[var(--gf-accent-cyan)] shadow-[3px_3px_0_var(--gf-border-frame)]"
            >
              {chip}
            </li>
          ))}
        </ul>

        {/* Cohesive branding lockup: Logo Pill -> PRESENTS -> GAMEFORGE */}
        <div className="gf-hero-lockup">
          <div className="hero-logo-pill-wrap flex max-w-full flex-col items-center">
            <span className="hero-logo-pill-trigger">
              <span className="hero-logo-pill">
                <Image
                  src="/logos/ieee-ssit-sairam.png"
                  alt="IEEE SSIT Sairam"
                  width={772}
                  height={301}
                  preload
                  sizes="260px"
                  className="hero-chapter-logo"
                />
              </span>
            </span>
          </div>

          <p className="gf-hero-presents pl-[0.38em] text-center font-sans font-semibold uppercase tracking-[0.38em] text-[var(--gf-ink-muted)]">
            Presents
          </p>

          <div className="relative inline-flex max-w-full flex-col items-center">
            <h1
              onClick={registerLogoTap}
              className="gf-hero-wordmark font-display-pixel whitespace-nowrap text-[var(--gf-ink)] select-none"
            >
              {eventContent.hero.wordmark}
            </h1>

            <div
              aria-hidden="true"
              className="gf-hero-splash pointer-events-none border-2 border-[#090C16] bg-[#151B2E] px-2.5 py-1 font-sub-pixel text-xs font-bold text-[#FCDB05] shadow-[3px_3px_0_#090C16]"
            >
              <HeroPhrase lines={splashTexts} />
            </div>
          </div>
        </div>

        {/* Campus location line */}
        <p className="gf-hero-location inline-flex w-fit max-w-full items-center justify-center gap-2 border-b-2 border-[#5DAE3B] pb-1 font-sans font-semibold tracking-[0.02em] text-[var(--gf-ink)]">
          <span className="inline-block h-2.5 w-2.5 shrink-0 bg-[#5DAE3B]" aria-hidden="true" />
          <span>{eventContent.hero.heroLocation}</span>
        </p>

        <p className="gf-hero-typing font-sub-pixel font-bold text-[var(--gf-accent-cyan)]">
          <HeroPhrase lines={typingLines} />
        </p>

        <div className="gf-hero-countdown-wrap flex w-full flex-col items-center">
          <time
            dateTime={countdown.targetIso}
            className="gf-hero-date text-balance font-sans font-semibold uppercase tracking-wider text-[var(--gf-ink-muted)]"
          >
            {eventContent.eventDay.date} · <span className="whitespace-nowrap">{eventContent.eventDay.reportingTime}</span>
          </time>
          <Countdown />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => openTermsModal()}
            className="gf-hero-btn pixel-btn pixel-btn-grass"
          >
            {eventContent.hero.primaryCta.label}
          </button>
          <a
            href={eventContent.hero.secondaryCta.href}
            className="gf-hero-btn pixel-btn pixel-btn-stone"
          >
            {eventContent.hero.secondaryCta.label}
          </a>
        </div>

        {/* Eligibility note */}
        <p className="gf-hero-eligibility font-sans font-medium text-[var(--gf-ink-muted)]">
          {eventContent.hero.eligibilityLine}
        </p>
      </div>
    </section>
  );
}
