"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import Counter from "@/components/Counter";
import DecryptedText from "@/components/DecryptedText";
import RotatingText from "@/components/RotatingText";
import StarBorder from "@/components/StarBorder";
import TextType from "@/components/TextType";
import { useGameWorld } from "@/components/gamification/GameWorldContext";
import { DiamondOreSpot } from "@/components/pixel/DiamondOreSpot";
import { IsometricVoxelBlock } from "@/components/pixel/PixelIcons";
import { eventContent } from "@/content/event";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

const PixelBlast = dynamic(() => import("@/components/PixelBlast"), {
  ssr: false,
  loading: () => <div className="h-full w-full pixel-dither-fallback" aria-hidden="true" />,
});

type CountdownState =
  | { status: "loading" }
  | { status: "hidden" }
  | {
      status: "active";
      days: number;
      hours: number;
      minutes: number;
      seconds: number;
    };

const STRICT_IST_ISO_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?\+05:30$/;
const PLACEHOLDER_ISO_RE = /placeholder|tbd|yyyy|xxxx/i;

function getKolkataTargetMs(iso: string): number | null {
  const trimmed = iso.trim();
  if (!trimmed || PLACEHOLDER_ISO_RE.test(trimmed) || !STRICT_IST_ISO_RE.test(trimmed)) {
    return null;
  }
  const parsed = Date.parse(trimmed);
  return Number.isNaN(parsed) ? null : parsed;
}

function computeCountdown(targetMs: number): CountdownState {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { status: "hidden" };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { status: "active", days, hours, minutes, seconds };
}

export function HeroSection() {
  const { theme, registerLogoTap, scrollToTarget, openTermsModal } = useGameWorld();
  const { allowWebGL, isMobileViewport, reducedMotion } = useDeviceCapabilities();
  const targetMs = getKolkataTargetMs(eventContent.hero.countdown.targetIso);
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    targetMs === null ? { status: "hidden" } : { status: "loading" }
  );

  useEffect(() => {
    if (targetMs === null) return;

    const update = () => {
      const next = computeCountdown(targetMs);
      setCountdown(next);
      return next.status === "active";
    };

    if (!update()) return;

    const timerId = window.setInterval(() => {
      if (!update()) {
        window.clearInterval(timerId);
      }
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [targetMs]);

  const units =
    countdown.status === "active"
      ? [
          { key: "days", label: eventContent.hero.countdown.units.days, value: countdown.days },
          { key: "hours", label: eventContent.hero.countdown.units.hours, value: countdown.hours },
          { key: "minutes", label: eventContent.hero.countdown.units.minutes, value: countdown.minutes },
          { key: "seconds", label: eventContent.hero.countdown.units.seconds, value: countdown.seconds },
        ]
      : [];

  const countdownSrSummary =
    countdown.status === "active"
      ? `${countdown.days} ${countdown.days === 1 ? "day" : "days"}, ${countdown.hours} ${countdown.hours === 1 ? "hour" : "hours"} until GameForge reporting time`
      : "";

  const isDay = theme === "day";

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[var(--gf-bg)] px-4 pt-28 pb-20 sm:px-6 sm:pt-24 sm:pb-12 lg:pt-28"
    >
      {/* Background: WebGL PixelBlast on desktop, static CSS pixel pattern on mobile/low-power/reduced-motion */}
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
            twinkle={0.22}
            transparent={isDay}
            lightMode={isDay}
            dpr={isMobileViewport ? 1 : 1.5}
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
            ? "radial-gradient(circle at center, rgba(234,244,255,0.68) 0%, rgba(234,244,255,0.92) 70%, #EAF4FF 100%)"
            : "radial-gradient(circle at center, rgba(14,18,32,0.58) 0%, rgba(14,18,32,0.88) 65%, #0E1220 100%)",
        }}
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
        <ul
          className="mb-5 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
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

        {/* Accessible exact H1 ("GAMEFORGE") separated from visual scrambled DecryptedText layer */}
        <h1 className="sr-only">{eventContent.hero.wordmark}</h1>

        {/* Wordmark (one single line from 360px up) + 5-tap easter egg + Tilted Yellow Splash */}
        <div className="relative inline-flex max-w-full flex-col items-center">
          <div
            onClick={registerLogoTap}
            aria-hidden="true"
            className="font-display-pixel whitespace-nowrap text-[clamp(1.45rem,7.2vw,4.75rem)] leading-tight text-[var(--gf-ink)] cursor-pointer select-none"
          >
            <DecryptedText
              text={eventContent.hero.wordmark}
              animateOn="view"
              sequential={true}
              revealDirection="start"
              speed={40}
              maxIterations={8}
              scrambleColor="#4AEDD9"
              hideSrText={true}
              className="text-[var(--gf-ink)]"
              encryptedClassName="text-[#5DAE3B]"
            />
          </div>

          <span className="sr-only">{eventContent.hero.splashTexts[0]}</span>

          {/* Tilted yellow splash text beside top-right of logo on desktop, tidy badge below on mobile */}
          <div
            aria-hidden="true"
            className="mt-3 sm:mt-0 sm:w-max sm:whitespace-nowrap sm:absolute sm:-right-4 sm:-top-11 md:-right-12 md:-top-11 lg:-right-32 lg:-top-11 xl:-right-44 xl:-top-11 sm:rotate-[-8deg] z-10 pointer-events-none"
          >
            <div className="inline-block whitespace-nowrap border-2 border-[#090C16] bg-[#151B2E] px-2.5 py-1 shadow-[3px_3px_0_#090C16]">
              <RotatingText
                texts={[...eventContent.hero.splashTexts]}
                rotationInterval={3200}
                effect="drop"
                mainClassName="font-sub-pixel text-xs sm:text-sm font-bold text-[#FCDB05] justify-center"
                splitBy="words"
                staggerDuration={0.02}
                hideSrText={true}
              />
            </div>
          </div>
        </div>

        {/* Organiser, resource persons & campus lines */}
        <div className="mt-4 flex w-full flex-col items-center justify-center gap-2 text-center">
          <p className="font-sans text-[clamp(0.95rem,0.85rem+0.4vw,1.25rem)] font-medium tracking-[0.02em] text-[var(--gf-accent-gold)]">
            {eventContent.hero.organiserLine}
          </p>

          <p className="font-sans text-[clamp(0.875rem,0.8rem+0.3vw,1.1rem)] font-medium tracking-[0.02em] text-[var(--gf-ink-muted)]">
            {eventContent.hero.mentorsLine}
          </p>

          <p className="mx-auto mt-0.5 inline-flex w-fit max-w-full items-center justify-center gap-2 border-b-2 border-[#5DAE3B] pb-1 font-sans text-[clamp(0.95rem,0.85rem+0.4vw,1.25rem)] font-semibold tracking-[0.02em] text-[var(--gf-ink)]">
            <span className="inline-block h-2.5 w-2.5 shrink-0 bg-[#5DAE3B]" aria-hidden="true" />
            <span>{eventContent.hero.heroLocation}</span>
          </p>
        </div>

        {/* Typing Subheadline — fixed height container kills CLS completely */}
        <div className="mt-4 flex min-h-[3.75rem] sm:min-h-[2.5rem] w-full items-center justify-center font-sub-pixel text-xl sm:text-2xl md:text-3xl font-bold text-[var(--gf-accent-cyan)]">
          <TextType
            text={[...eventContent.hero.typingLines]}
            typingSpeed={55}
            deletingSpeed={35}
            pauseDuration={1800}
            cursorStyle="block"
            cursorCharacter="█"
            cursorColor="#FCDB05"
            textColors={
              isDay
                ? ["#0B6B61", "#23630F", "#8C5C00"]
                : ["#4AEDD9", "#77D952", "#FCDB05"]
            }
          />
        </div>

        {/* Reporting Time Asia/Kolkata Countdown — hidden if invalid or past */}
        {countdown.status === "loading" && (
          <div className="mt-6 w-full max-w-xl invisible min-h-[118px]" aria-hidden="true" />
        )}
        {countdown.status === "active" && (
          <div className="mt-6 w-full max-w-xl">
            <p
              aria-hidden="true"
              className="mb-2.5 font-sans text-xs font-semibold uppercase tracking-widest text-[var(--gf-ink-muted)]"
            >
              {eventContent.hero.countdown.label}
            </p>
            <span className="sr-only">{countdownSrSummary}</span>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5" aria-hidden="true">
              {units.map((unit) => (
                <div
                  key={unit.key}
                  className="pixel-panel flex min-h-[78px] flex-col items-center justify-center px-2 py-3 sm:py-4 bg-[var(--gf-surface)]"
                >
                  <div className="font-display-pixel text-[var(--gf-accent-gold)] tabular-nums">
                    <Counter
                      value={unit.value}
                      minDigits={2}
                      fontSize="clamp(18px, 4.4vw, 26px)"
                      fontWeight={700}
                      textColor={isDay ? "#8C5C00" : "#FCDB05"}
                      padding={2}
                      gap={1}
                      fade={0}
                      hideSrText={true}
                    />
                  </div>
                  <span className="mt-1.5 font-sub-pixel text-xs font-bold tracking-widest text-[var(--gf-ink-muted)]">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Hero CTAs */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <div className="gf-voxel-scope">
            <StarBorder
              as="button"
              type="button"
              onClick={() => openTermsModal(false)}
              color="#FCDB05"
              trailColor="#5DAE3B"
              backgroundColor="#5DAE3B"
              textColor="#090C16"
              borderColor="#090C16"
              radius={0}
              thickness={2}
              duration={4}
              className="pixel-btn pixel-btn-grass min-h-[48px] px-7 py-3 text-base font-bold"
            >
              {eventContent.hero.primaryCta.label}
            </StarBorder>
          </div>

          <a
            href={eventContent.hero.secondaryCta.href}
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget(eventContent.hero.secondaryCta.href);
            }}
            className="pixel-btn pixel-btn-stone min-h-[48px] px-7 py-3 text-base"
          >
            {eventContent.hero.secondaryCta.label}
          </a>
        </div>

        {/* Eligibility note */}
        <p className="mt-3.5 font-sans text-xs sm:text-sm font-medium text-[var(--gf-ink-muted)]">
          {eventContent.hero.eligibilityLine}
        </p>
      </div>

      {/* Hidden Diamond Ore #1 */}
      <DiamondOreSpot diamondId="hero" className="absolute right-3 bottom-3 z-20" />
    </section>
  );
}
