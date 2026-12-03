"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { eventContent } from "@/content/event";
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
  "run",
  "venue",
  "rulebook",
  "mentor",
  "rewards",
  "faq",
  "respawn",
] as const;

interface ToastState {
  id: string;
  title: string;
  isCreative?: boolean;
}

export function GamificationHUD() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [level, setLevel] = useState(1);
  const [muted, setMuted] = useState(true);
  const [toast, setToast] = useState<ToastState | null>(null);
  const unlockedRef = useRef<Set<string>>(new Set(["hero"]));
  const toastTimerRef = useRef<number>(0);
  const confettiCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const konamiIndexRef = useRef(0);

  const showToast = useCallback((id: string, title: string, isCreative = false) => {
    window.clearTimeout(toastTimerRef.current);
    setToast({ id, title, isCreative });
    soundEngine.playAchievement();
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  const launchPixelConfetti = useCallback(() => {
    const canvas = confettiCanvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const palette = ["#5DAE3B", "#4AEDD9", "#FCDB05", "#F97316", "#C0392B"];
    const pieces = Array.from({ length: 90 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      vx: (Math.random() - 0.5) * 220,
      vy: 140 + Math.random() * 260,
      size: 6 + Math.floor(Math.random() * 6),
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
    }, 4500);
  }, []);

  // Scroll XP bar progress tracking
  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(ratio);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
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
            setLevel((prev) => Math.max(prev, idx + 1));
          }
          if (!unlockedRef.current.has(id)) {
            unlockedRef.current.add(id);
            const message = eventContent.gamification.achievements[id];
            if (message && id !== "hero") {
              showToast(id, message);
            }
          }
        }
      },
      { threshold: 0.25, rootMargin: "-60px 0px -20% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [showToast]);

  // Konami code listener
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const expected = KONAMI_SEQUENCE[konamiIndexRef.current];
      if (key === expected) {
        konamiIndexRef.current += 1;
        if (konamiIndexRef.current === KONAMI_SEQUENCE.length) {
          konamiIndexRef.current = 0;
          if (!unlockedRef.current.has("konami")) {
            unlockedRef.current.add("konami");
          }
          launchPixelConfetti();
          showToast(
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
  }, [launchPixelConfetti, showToast]);

  useEffect(() => {
    return () => window.clearTimeout(toastTimerRef.current);
  }, []);

  const filledSegments = Math.round(scrollProgress * XP_SEGMENTS);

  const handleToggleSound = () => {
    const nextMuted = soundEngine.toggle();
    setMuted(nextMuted);
  };

  return (
    <>
      {/* Fixed Top XP Bar + Sound Toggle */}
      <div
        className="fixed top-0 left-0 right-0 z-50 bg-[#090C16]/95 border-b-2 border-[#1C243C] px-3 sm:px-6 py-1.5"
        aria-label="World XP Progress Bar"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <span className="inline-flex items-center justify-center bg-[#5DAE3B] text-[#090C16] px-2 py-0.5 font-display-pixel text-[10px] leading-none border border-[#090C16] shrink-0">
              {eventContent.gamification.hud.levelPrefix} {level}
            </span>
            <div
              className="grid flex-1 max-w-md gap-[2px] bg-[#0E1220] p-[2px] border border-[#2A3454]"
              style={{ gridTemplateColumns: `repeat(${XP_SEGMENTS}, minmax(0, 1fr))` }}
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(scrollProgress * 100)}
              aria-label="Page exploration progress"
            >
              {Array.from({ length: XP_SEGMENTS }).map((_, i) => (
                <span
                  key={i}
                  className={`h-2 transition-colors duration-100 ${
                    i < filledSegments
                      ? "bg-[#5DAE3B] shadow-[inset_0_1px_0_#77D952]"
                      : "bg-[#151B2E]"
                  }`}
                />
              ))}
            </div>
            <span className="hidden md:inline font-sub-pixel text-xs text-[#B8C3DC] tabular-nums shrink-0">
              {Math.round(scrollProgress * 100)}% {eventContent.gamification.hud.xpSuffix}
            </span>
          </div>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-pressed={!muted}
            aria-label={muted ? "Unmute 8-bit sound effects" : "Mute 8-bit sound effects"}
            className="inline-flex items-center gap-1.5 border-2 border-[#2A3454] bg-[#151B2E] px-2.5 py-1 font-sub-pixel text-xs font-bold text-[#F4F7FF] hover:border-[#4AEDD9] transition-colors shrink-0 cursor-pointer"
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

      {/* Achievement Toast (never stacks more than 1) */}
      <div
        className="fixed bottom-4 right-4 z-[70] pointer-events-none max-w-[calc(100vw-2rem)]"
        aria-live="polite"
        aria-atomic="true"
      >
        {toast && (
          <div
            key={toast.id}
            className="pixel-panel pointer-events-auto flex items-center gap-3 px-4 py-3 bg-[#151B2E] border-2 border-[#FCDB05] max-w-sm"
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
              <p className="font-display-pixel text-[10px] text-[#FCDB05] uppercase tracking-wider">
                {eventContent.gamification.hud.achievementHeading}
              </p>
              <p className="font-sub-pixel text-sm font-bold text-[#F4F7FF] truncate">
                {toast.title}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Konami Pixel Confetti Canvas */}
      <canvas
        ref={confettiCanvasRef}
        className="fixed inset-0 z-[80] pointer-events-none"
        aria-hidden="true"
      />
    </>
  );
}
