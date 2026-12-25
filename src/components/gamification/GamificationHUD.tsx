"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { eventContent } from "@/content/event";
import { useGameWorld } from "@/components/gamification/GameWorldContext";
import { soundEngine } from "@/lib/sound";

const XP_SEGMENTS = 18;
const KONAMI_SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

const SECTION_ORDER = [
  "hero",
  "world-info",
  "quests",
  "skill-tree",
  "schedule",
  "venue",
  "guidelines",
  "mentors",
  "rewards",
  "faq",
  "respawn",
] as const;

export function GamificationHUD() {
  const { gamemode, setGamemode, toast, triggerToast, triggerConfetti, confettiSignal } =
    useGameWorld();
  const [level, setLevel] = useState(1);
  const [muted, setMuted] = useState(true);

  const unlockedRef = useRef<Set<string>>(new Set(["hero"]));
  const barFillRef = useRef<HTMLDivElement | null>(null);
  const progressbarRef = useRef<HTMLDivElement | null>(null);
  const xpTextRef = useRef<HTMLSpanElement | null>(null);
  const confettiCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const konamiIndexRef = useRef(0);

  const launchPixelConfetti = useCallback(() => {
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const palette = ["#5DAE3B", "#4AEDD9", "#FCDB05", "#F97316", "#C0392B"];
    const count = window.innerWidth < 768 ? 48 : 84;
    const pieces = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 120,
      vx: (Math.random() - 0.5) * 200,
      vy: 140 + Math.random() * 240,
      size: 6 + Math.floor(Math.random() * 5),
      color: palette[Math.floor(Math.random() * palette.length)],
    }));

    let last = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let alive = false;
      for (const p of pieces) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 260 * dt;
        if (p.y < canvas.height + 24) {
          alive = true;
          ctx.fillStyle = p.color;
          ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
        }
      }

      if (alive) {
        raf = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    raf = requestAnimationFrame(frame);
    window.setTimeout(() => {
      cancelAnimationFrame(raf);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 3800);
  }, []);

  // Trigger confetti when context fires confettiSignal
  useEffect(() => {
    if (confettiSignal > 0) {
      launchPixelConfetti();
    }
  }, [confettiSignal, launchPixelConfetti]);

  // Zero-state rAF-throttled XP bar scroll transform (transform: scaleX only)
  useEffect(() => {
    let raf = 0;
    let lastPct = -1;

    const paintScroll = () => {
      raf = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const pct = Math.round(ratio * 100);

      if (barFillRef.current) {
        barFillRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      if (pct !== lastPct) {
        lastPct = pct;
        if (progressbarRef.current) {
          progressbarRef.current.setAttribute("aria-valuenow", String(pct));
        }
        if (xpTextRef.current) {
          xpTextRef.current.textContent = `${pct}% ${eventContent.gamification.hud.xpSuffix}`;
        }
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paintScroll);
    };

    paintScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Section observer: increases level + unlocks once-per-section achievements
  useEffect(() => {
    const elements = SECTION_ORDER.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.id;
          const idx = SECTION_ORDER.indexOf(id as (typeof SECTION_ORDER)[number]);
          if (idx >= 0) {
            setLevel((prev) => (idx + 1 > prev ? idx + 1 : prev));
          }
          if (!unlockedRef.current.has(id)) {
            unlockedRef.current.add(id);
            const message = eventContent.gamification.achievements[id];
            if (message && id !== "hero") {
              triggerToast(id, message);
            }
          }
        }
      },
      { threshold: 0.25, rootMargin: "-60px 0px -20% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [triggerToast]);

  // Konami code listener
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const expected = KONAMI_SEQUENCE[konamiIndexRef.current];
      if (key === expected) {
        konamiIndexRef.current += 1;
        if (konamiIndexRef.current === KONAMI_SEQUENCE.length) {
          konamiIndexRef.current = 0;
          setGamemode("creative");
          triggerConfetti();
          triggerToast(
            "konami",
            eventContent.gamification.achievements.konami ?? "Creative mode unlocked",
            true
          );
        }
      } else {
        konamiIndexRef.current = key === KONAMI_SEQUENCE[0] ? 1 : 0;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setGamemode, triggerConfetti, triggerToast]);

  const handleToggleSound = () => {
    const nextMuted = soundEngine.toggle();
    setMuted(nextMuted);
  };

  const isCreative = gamemode === "creative";

  return (
    <>
      {/* Fixed Top XP Bar + Sound Toggle (zero React re-renders during scroll) */}
      <div
        className="fixed top-0 left-0 right-0 z-50 border-b-2 border-[var(--gf-border-subtle)] bg-[var(--gf-hud-bg)] px-3 sm:px-6 py-1.5 transition-colors duration-700"
        aria-label="World XP Progress Bar"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <span
              className={`inline-flex items-center justify-center px-2 py-0.5 font-display-pixel text-[10px] leading-none border border-[#090C16] shrink-0 ${
                isCreative
                  ? "bg-[#FCDB05] text-[#090C16]"
                  : "bg-[#5DAE3B] text-[#090C16]"
              }`}
            >
              {eventContent.gamification.hud.levelPrefix} {level}
            </span>

            <div
              ref={progressbarRef}
              className="relative h-3 flex-1 max-w-md overflow-hidden bg-[#0E1220] border border-[#2A3454]"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={0}
              aria-label="Page exploration progress"
            >
              {/* GPU scaleX fill */}
              <div
                ref={barFillRef}
                className={`absolute inset-0 origin-left will-change-transform ${
                  isCreative
                    ? "bg-[#FCDB05] shadow-[inset_0_2px_0_#FFF078]"
                    : "bg-[#5DAE3B] shadow-[inset_0_2px_0_#77D952]"
                }`}
                style={{ transform: "scaleX(0)" }}
              />
              {/* Crisp static segment mask */}
              <div
                className="pointer-events-none absolute inset-0 grid"
                style={{ gridTemplateColumns: `repeat(${XP_SEGMENTS}, minmax(0, 1fr))` }}
                aria-hidden="true"
              >
                {Array.from({ length: XP_SEGMENTS }).map((_, i) => (
                  <span key={i} className="border-r border-[#090C16]/75 last:border-r-0" />
                ))}
              </div>
            </div>

            <span
              ref={xpTextRef}
              className="hidden md:inline font-sub-pixel text-xs text-[var(--gf-ink-muted)] tabular-nums shrink-0"
            >
              0% {eventContent.gamification.hud.xpSuffix}
            </span>
          </div>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-pressed={!muted}
            aria-label={
              muted
                ? `${eventContent.gamification.hud.sfxOff} — unmute 8-bit sound effects`
                : `${eventContent.gamification.hud.sfxOn} — mute 8-bit sound effects`
            }
            className="inline-flex min-h-[32px] sm:min-h-[34px] items-center gap-1.5 border-2 border-[var(--gf-border-subtle)] bg-[var(--gf-surface)] px-2.5 py-1 font-sub-pixel text-xs font-bold text-[var(--gf-ink)] hover:border-[#4AEDD9] transition-colors shrink-0 cursor-pointer"
          >
            <span
              className={`inline-block w-2 h-2 ${muted ? "bg-[#8B8B8B]" : "bg-[#5DAE3B]"}`}
              aria-hidden="true"
            />
            <span>
              {muted
                ? eventContent.gamification.hud.sfxOff
                : eventContent.gamification.hud.sfxOn}
            </span>
          </button>
        </div>
      </div>

      {/* Achievement Toast (never stacks more than 1; clears sticky mobile CTA) */}
      <div
        className="fixed bottom-[82px] lg:bottom-4 right-4 z-[70] pointer-events-none max-w-[calc(100vw-2rem)]"
        aria-live="polite"
        aria-atomic="true"
      >
        {toast && (
          <div
            key={toast.id}
            className="pixel-panel pointer-events-auto flex items-center gap-3 px-4 py-3 bg-[var(--gf-surface)] border-2 border-[#FCDB05] max-w-sm"
          >
            <span
              className={`grid h-8 w-8 shrink-0 place-items-center border-2 border-[#090C16] font-display-pixel text-xs ${
                toast.isCreative
                  ? "bg-[#4AEDD9] text-[#090C16]"
                  : "bg-[#FCDB05] text-[#090C16]"
              }`}
              aria-hidden="true"
            >
              ★
            </span>
            <div className="min-w-0">
              <p className="font-display-pixel text-[10px] text-[var(--gf-accent-gold)] uppercase tracking-wider">
                {eventContent.gamification.hud.achievementHeading}
              </p>
              <p className="font-sub-pixel text-sm font-bold text-[var(--gf-ink)] truncate">
                {toast.title}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Creative Mode Ambient Floating Pixel Particles (desktop only, no reduced motion) */}
      {isCreative && (
        <div
          className="pointer-events-none fixed inset-0 z-[15] hidden md:block overflow-hidden"
          aria-hidden="true"
        >
          {[
            { top: "18%", left: "6%", color: "#FCDB05", cls: "animate-voxel-bob" },
            { top: "38%", right: "5%", color: "#4AEDD9", cls: "animate-voxel-bob-slow" },
            { top: "68%", left: "9%", color: "#5DAE3B", cls: "animate-voxel-bob-slow" },
            { top: "82%", right: "8%", color: "#F97316", cls: "animate-voxel-bob" },
          ].map((mote, i) => (
            <span
              key={i}
              className={`absolute h-2.5 w-2.5 opacity-60 ${mote.cls}`}
              style={{
                top: mote.top,
                left: mote.left,
                right: mote.right,
                backgroundColor: mote.color,
              }}
            />
          ))}
        </div>
      )}

      {/* Konami / Creative Confetti Canvas */}
      <canvas
        ref={confettiCanvasRef}
        className="fixed inset-0 z-[80] pointer-events-none"
        aria-hidden="true"
      />
    </>
  );
}
