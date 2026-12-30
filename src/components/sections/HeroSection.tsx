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
      className="grid w-full max-w-xl grid-cols-4 gap-2 sm:gap-3"
    >
      {Object.values(countdown.units).map((unit, index) => (
        <div key={unit} className="pixel-panel flex flex-col items-center justify-center py-2.5 sm:py-3">
          <span className="font-display-pixel text-[clamp(1rem,4.4vw,1.625rem)] leading-tight text-[var(--gf-accent-gold)] tabular-nums">
            {remaining === null ? "--" : String(values[index]).padStart(2, "0")}
          </span>
          <span className="mt-1 font-sub-pixel text-xs font-bold tracking-widest text-[var(--gf-ink-muted)]">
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
      className="relative isolate flex min-h-[100dvh] w-full flex-col overflow-hidden bg-[var(--gf-bg)] pt-[4.5rem]"
    >
      {/* Background: WebGL PixelBlast on desktop, static CSS pixel pattern on mobile/low-power/reduced-motion */}
      <div className="pointer-events-none absolute inset-0 -z-20">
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
      </div>

      {/* Vignette contrast scrim for WCAG AA legibility in both Night and Day themes */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: isDay
            ? "radial-gradient(circle at center, rgba(234,244,255,0.84) 0%, rgba(234,244,255,0.92) 70%, #EAF4FF 100%)"
            : "radial-gradient(circle at center, rgba(14,18,32,0.78) 0%, rgba(14,18,32,0.88) 65%, #0E1220 100%)",
        }}
        aria-hidden="true"
      />

      {/* Floating CSS-only isometric voxel blocks */}
      <IsometricVoxelBlock
        size={48}
        topColor="#5DAE3B"
        leftColor="#7A4B2A"
        rightColor="#57331A"
        className={`hidden md:block absolute top-28 left-[8%] ${allowEffects ? "animate-voxel-bob" : ""}`}
      />
      <IsometricVoxelBlock
        size={38}
        topColor="#4AEDD9"
        leftColor="#1EA697"
        rightColor="#126E64"
        className={`hidden md:block absolute top-36 right-[10%] ${allowEffects ? "animate-voxel-bob-slow" : ""}`}
      />
      <IsometricVoxelBlock
        size={42}
        topColor="#FCDB05"
        leftColor="#B38F00"
        rightColor="#7A6000"
        className={`hidden lg:block absolute bottom-20 left-[12%] ${allowEffects ? "animate-voxel-bob-slow" : ""}`}
      />
      <IsometricVoxelBlock
        size={34}
        topColor="#F97316"
        leftColor="#C0392B"
        rightColor="#882319"
        className={`hidden lg:block absolute bottom-24 right-[12%] ${allowEffects ? "animate-voxel-bob" : ""}`}
      />

      <div className="relative mx-auto flex min-h-[calc(100dvh-4.5rem)] w-full max-w-5xl flex-1 flex-col items-center justify-center gap-3 px-4 py-4 text-center sm:gap-3.5 sm:px-6 sm:py-5">
        {/* Format Chips */}
        <ul
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
          aria-label="Event format highlights"
        >
          {eventContent.hero.chips.map((chip) => (
            <li
              key={chip}
              className="border-2 border-[var(--gf-border-frame)] bg-[var(--gf-surface)] px-3 py-1 font-sub-pixel text-xs sm:text-sm font-bold uppercase tracking-wider text-[var(--gf-accent-cyan)] shadow-[3px_3px_0_var(--gf-border-frame)]"
            >
              {chip}
            </li>
          ))}
        </ul>

        {/* Cohesive branding lockup: Logo Pill -> PRESENTS -> GAMEFORGE */}
        <div className="flex w-full max-w-full flex-col items-center gap-2 sm:gap-2.5">
          <div className="hero-logo-pill-wrap flex w-full max-w-full flex-col items-center">
            <span className="hero-logo-pill-trigger">
              <span className="hero-logo-pill">
                <Image
                  src="/logos/ieee-ssit-sairam.png"
                  alt={eventContent.brand.organiser}
                  width={780}
                  height={309}
                  preload
                  sizes="(max-width: 768px) 70vw, 240px"
                  className="hero-chapter-logo"
                />
              </span>
            </span>
          </div>

          <p className="pl-[0.38em] text-center font-sans text-[11px] font-semibold uppercase tracking-[0.38em] text-[var(--gf-ink-muted)] sm:text-xs">
            Presents
          </p>

          <div className="relative inline-flex max-w-full flex-col items-center">
            <h1
              onClick={registerLogoTap}
              className="font-display-pixel whitespace-nowrap text-[clamp(1.45rem,7.2vw,4.75rem)] leading-tight text-[var(--gf-ink)] select-none"
            >
              {eventContent.hero.wordmark}
            </h1>

            <div
              aria-hidden="true"
              className="pointer-events-none mt-2 border-2 border-[#090C16] bg-[#151B2E] px-2.5 py-1 font-sub-pixel text-xs font-bold text-[#FCDB05] shadow-[3px_3px_0_#090C16] lg:absolute lg:-right-28 lg:-top-11 lg:mt-0 lg:rotate-[-8deg] lg:text-sm xl:-right-40"
            >
              <HeroPhrase lines={splashTexts} />
            </div>
          </div>
        </div>

        {/* Campus location line */}
        <p className="inline-flex w-fit max-w-full items-center justify-center gap-2 border-b-2 border-[#5DAE3B] pb-1 font-sans text-[clamp(0.95rem,0.85rem+0.4vw,1.25rem)] font-semibold tracking-[0.02em] text-[var(--gf-ink)]">
          <span className="inline-block h-2.5 w-2.5 shrink-0 bg-[#5DAE3B]" aria-hidden="true" />
          <span>{eventContent.hero.heroLocation}</span>
        </p>

        <p className="font-sub-pixel text-xl font-bold text-[var(--gf-accent-cyan)] sm:text-2xl md:text-3xl">
          <HeroPhrase lines={typingLines} />
        </p>

        <div className="flex w-full flex-col items-center gap-2">
          <time
            dateTime={countdown.targetIso}
            className="text-balance font-sans text-xs font-semibold uppercase tracking-wider text-[var(--gf-ink-muted)] sm:text-sm"
          >
            {eventContent.eventDay.date} · <span className="whitespace-nowrap">{eventContent.eventDay.reportingTime}</span>
          </time>
          <Countdown />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-1">
          <button
            type="button"
            onClick={() => openTermsModal()}
            className="pixel-btn pixel-btn-grass min-h-[48px] px-7 py-3 text-base"
          >
            {eventContent.hero.primaryCta.label}
          </button>
          <a
            href={eventContent.hero.secondaryCta.href}
            className="pixel-btn pixel-btn-stone min-h-[48px] px-7 py-3 text-base"
          >
            {eventContent.hero.secondaryCta.label}
          </a>
        </div>

        {/* Eligibility note */}
        <p className="font-sans text-xs sm:text-sm font-medium text-[var(--gf-ink-muted)]">
          {eventContent.hero.eligibilityLine}
        </p>
      </div>
    </section>
  );
}
