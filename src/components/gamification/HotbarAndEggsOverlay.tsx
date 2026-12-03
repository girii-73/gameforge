"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { eventContent } from "@/content/event";
import { useGameWorld } from "@/components/gamification/GameWorldContext";
import { PixelDiamondOre, PixelForgeMob, PixelGrassBlock } from "@/components/pixel/PixelIcons";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

const PixelSnow = dynamic(() => import("@/components/PixelSnow"), {
  ssr: false,
});

interface ConsoleEntry {
  id: number;
  text: string;
  tone: "info" | "success" | "error";
}

const SECTION_TARGETS = [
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
  "partners",
];

const COMMAND_SUGGESTIONS = [
  "/help",
  "/time set day",
  "/time set night",
  "/weather clear",
  "/weather snow",
  "/tp hero",
  "/tp quests",
  "/tp skill-tree",
  "/tp run",
  "/tp venue",
  "/tp rulebook",
  "/tp mentor",
  "/tp faq",
  "/tp respawn",
  "/give diamond",
  "/gamemode creative",
  "/gamemode survival",
  "/summon forge-golem",
  "/summon spark-beetle",
  "/seed",
  "/register",
];

export function HotbarAndEggsOverlay() {
  const {
    weather,
    inventory,
    foundDiamonds,
    hasCollectedAny,
    treasureOpen,
    consoleOpen,
    activeMob,
    setTheme,
    setWeather,
    setGamemode,
    closeConsole,
    openTreasure,
    closeTreasure,
    giveBonusItem,
    summonMob,
    popMob,
    triggerConfetti,
    triggerToast,
    scrollToTarget,
  } = useGameWorld();

  const { allowWebGL, reducedMotion } = useDeviceCapabilities();

  const [input, setInput] = useState("/");
  const [logs, setLogs] = useState<ConsoleEntry[]>([
    {
      id: 1,
      text: "GameForge console ready. Type /help or press Tab to autocomplete.",
      tone: "info",
    },
  ]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (consoleOpen) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 30);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [consoleOpen]);

  const appendLog = (text: string, tone: ConsoleEntry["tone"] = "info") => {
    setLogs((prev) => [...prev.slice(-7), { id: Date.now() + Math.random(), text, tone }]);
  };

  const executeCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    setHistory((prev) => [trimmed, ...prev.slice(0, 15)]);
    setHistoryIdx(-1);

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg1 = parts[1]?.toLowerCase() ?? "";
    const arg2 = parts[2]?.toLowerCase() ?? "";

    if (cmd === "/help") {
      appendLog(
        "Commands: /help, /time set day|night, /weather clear|snow, /tp <section>, /give diamond, /gamemode creative|survival, /summon <mob>, /seed, /register",
        "success"
      );
      return;
    }

    if (cmd === "/time" && arg1 === "set" && (arg2 === "day" || arg2 === "night")) {
      setTheme(arg2);
      appendLog(`Time set to ${arg2}.`, "success");
      return;
    }

    if (cmd === "/weather" && (arg1 === "clear" || arg1 === "snow")) {
      setWeather(arg1);
      appendLog(`Weather changed to ${arg1}.`, "success");
      return;
    }

    if (cmd === "/tp") {
      const target = arg1.replace(/^#/, "");
      if (SECTION_TARGETS.includes(target)) {
        scrollToTarget(`#${target}`);
        appendLog(`Teleported to #${target}.`, "success");
        closeConsole();
      } else {
        appendLog(`Unknown section "${arg1}". Try: ${SECTION_TARGETS.join(", ")}`, "error");
      }
      return;
    }

    if (cmd === "/give" && arg1 === "diamond") {
      giveBonusItem("diamond");
      triggerConfetti();
      appendLog("Gave 1 bonus Diamond to inventory.", "success");
      return;
    }

    if (cmd === "/gamemode" && (arg1 === "creative" || arg1 === "survival")) {
      setGamemode(arg1);
      if (arg1 === "creative") {
        triggerConfetti();
        triggerToast(
          "creative-cmd",
          eventContent.gamification.achievements.konami ?? "Creative mode unlocked",
          true
        );
      }
      appendLog(`Gamemode set to ${arg1}.`, "success");
      return;
    }

    if (cmd === "/summon") {
      summonMob(arg1 || "forge-golem");
      appendLog(`Summoned ${arg1 || "forge-golem"}. Tap it to pop!`, "success");
      closeConsole();
      return;
    }

    if (cmd === "/seed") {
      appendLog(`Seed: [${eventContent.easterEggs.seed}]`, "success");
      return;
    }

    if (cmd === "/register") {
      appendLog("Opening GameForge registration...", "success");
      window.open(eventContent.respawn.registrationUrl, "_blank", "noopener,noreferrer");
      closeConsole();
      return;
    }

    appendLog("Unknown command. Try /help", "error");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      closeConsole();
      return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      const match = COMMAND_SUGGESTIONS.find((c) => c.startsWith(val));
      if (match) setInput(match);
      return;
    }
    if (e.key === "ArrowUp" && history.length > 0) {
      e.preventDefault();
      const nextIdx = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("/");
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    }
  };

  const hotbarSlots = useMemo(() => {
    const slots = [
      { id: "grass", label: "Grass", count: inventory.grass, color: "#5DAE3B" },
      { id: "dirt", label: "Dirt", count: inventory.dirt, color: "#7A4B2A" },
      { id: "diamond-bonus", label: "Bonus", count: inventory.diamondBonus, color: "#4AEDD9" },
      { id: "mob", label: "Sparks", count: inventory.mobSparks, color: "#F97316" },
    ];
    return slots;
  }, [inventory]);

  const allDiamondsFound = foundDiamonds.length >= 7;

  return (
    <>
      {/* Weather Overlay (/weather snow) */}
      {weather === "snow" && (
        <div className="pointer-events-none fixed inset-0 z-30" aria-hidden="true">
          {allowWebGL ? (
            <PixelSnow
              variant="square"
              density={0.35}
              speed={0.85}
              pixelSize={3}
              glow={0.4}
              twinkle={0.2}
              mouseInteraction={false}
              opacity={0.75}
            />
          ) : (
            <div
              className="h-full w-full opacity-50"
              style={{
                backgroundImage:
                  "radial-gradient(#FFFFFF 2px, transparent 2px), radial-gradient(#4AEDD9 1.5px, transparent 1.5px)",
                backgroundSize: "48px 48px, 72px 72px",
                backgroundPosition: "0 0, 24px 18px",
              }}
            />
          )}
        </div>
      )}

      {/* Wandering / Summoned Original Blocky Mob */}
      {activeMob && !reducedMotion && (
        <div
          className="fixed bottom-[84px] lg:bottom-14 z-[65] pointer-events-none"
          style={{
            left: activeMob.direction === 1 ? "6%" : "auto",
            right: activeMob.direction === -1 ? "6%" : "auto",
          }}
        >
          <button
            type="button"
            onClick={popMob}
            aria-label={`Tap wandering ${activeMob.variant}`}
            className="pointer-events-auto inline-flex min-h-[48px] min-w-[48px] flex-col items-center justify-center p-1 cursor-pointer animate-sprite-step hover:scale-110 transition-transform"
          >
            <PixelForgeMob variant={activeMob.variant} className="w-11 h-11" />
            <span className="mt-0.5 bg-[#090C16]/90 px-1.5 py-0.5 font-display-pixel text-[8px] text-[#FCDB05]">
              TAP!
            </span>
          </button>
        </div>
      )}

      {/* 9-Slot Mini Hotbar (appears only after first collected item; clears sticky mobile CTA) */}
      {hasCollectedAny && (
        <aside
          aria-label="Collected voxel inventory hotbar"
          className="fixed bottom-[80px] lg:bottom-4 left-3 sm:left-1/2 sm:-translate-x-1/2 z-[55] max-w-[calc(100vw-1.5rem)]"
        >
          <div className="pixel-panel flex items-center gap-1 bg-[var(--gf-hud-bg)] p-1.5 shadow-[4px_4px_0_#090C16]">
            {hotbarSlots.map((slot) => (
              <div
                key={slot.id}
                title={`${slot.label}: ${slot.count}`}
                className="pixel-slot relative flex h-10 w-10 items-center justify-center"
              >
                {slot.count > 0 ? (
                  <>
                    <span
                      className="h-4 w-4 border border-[#090C16]"
                      style={{ backgroundColor: slot.color }}
                      aria-hidden="true"
                    />
                    <span className="absolute right-0.5 bottom-0 font-display-pixel text-[8px] text-[#FCDB05]">
                      {slot.count}
                    </span>
                  </>
                ) : (
                  <span className="h-2 w-2 bg-white/10" aria-hidden="true" />
                )}
              </div>
            ))}

            {/* Slot 5..8 filler slots to complete crisp 9-slot bar on desktop, compact on 360px */}
            {[5, 6, 7, 8].map((n) => (
              <div
                key={n}
                className="hidden sm:flex pixel-slot h-10 w-10 items-center justify-center"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 bg-white/10" />
              </div>
            ))}

            {/* Slot 9: 7 Hidden Diamonds Counter */}
            <button
              type="button"
              onClick={() => {
                if (allDiamondsFound) openTreasure();
              }}
              aria-label={`Hidden diamonds found: ${foundDiamonds.length} of 7`}
              className={`pixel-slot relative flex h-10 min-w-[54px] items-center justify-center gap-1 px-2 ${
                allDiamondsFound ? "border-[#4AEDD9] cursor-pointer" : "cursor-default"
              }`}
            >
              <PixelDiamondOre className="w-4 h-4" />
              <span className="font-display-pixel text-[9px] text-[#4AEDD9] tabular-nums">
                {foundDiamonds.length}/7
              </span>
            </button>
          </div>
        </aside>
      )}

      {/* Command Console (/ on desktop or hidden / in footer) */}
      {consoleOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={eventContent.easterEggs.consoleTitle}
          className="fixed inset-x-0 bottom-[76px] lg:bottom-4 z-[85] mx-auto w-[min(94vw,640px)] px-2"
        >
          <div className="pixel-panel bg-[#090C16]/95 p-3 sm:p-4 border-2 border-[#4AEDD9]">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="font-display-pixel text-[10px] text-[#FCDB05]">
                {eventContent.easterEggs.consoleTitle}
              </span>
              <button
                type="button"
                onClick={closeConsole}
                aria-label="Close command console"
                className="min-h-[36px] min-w-[36px] border border-[#2A3454] bg-[#151B2E] px-2 font-display-pixel text-[9px] text-[#F4F7FF] cursor-pointer"
              >
                ESC
              </button>
            </div>

            <div className="mb-3 max-h-36 overflow-y-auto space-y-1.5 border border-[#263152] bg-[#0E1220] p-2.5 text-xs sm:text-sm font-mono">
              {logs.map((entry) => (
                <p
                  key={entry.id}
                  className={
                    entry.tone === "error"
                      ? "text-[#F87171]"
                      : entry.tone === "success"
                      ? "text-[#77D952]"
                      : "text-[#B8C3DC]"
                  }
                >
                  {entry.text}
                </p>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                executeCommand(input);
                setInput("/");
              }}
              className="flex gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={eventContent.easterEggs.consolePlaceholder}
                aria-label="Command input"
                className="min-h-[44px] flex-1 border-2 border-[#263152] bg-[#0E1220] px-3 text-sm text-[#F4F7FF] placeholder:text-[#8B8B8B] font-mono focus:outline-none focus:border-[#FCDB05]"
              />
              <button type="submit" className="pixel-btn pixel-btn-grass px-4 text-xs">
                RUN
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Treasure Room Modal (unlocked at 7/7 diamonds) */}
      {treasureOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="treasure-room-title"
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#090C16]/85 px-4"
        >
          <div className="pixel-panel w-full max-w-lg p-6 sm:p-8 bg-[var(--gf-surface)] border-2 border-[#4AEDD9]">
            <div className="flex items-center gap-3">
              <PixelGrassBlock className="w-8 h-8" />
              <span className="border border-[#090C16] bg-[#4AEDD9] px-2.5 py-1 font-display-pixel text-[9px] text-[#090C16]">
                {eventContent.easterEggs.treasureModal.badge}
              </span>
            </div>

            <h2
              id="treasure-room-title"
              className="mt-4 font-display-pixel text-base sm:text-xl text-[var(--gf-ink)] leading-relaxed"
            >
              {eventContent.easterEggs.treasureModal.heading}
            </h2>

            <div className="pixel-slot mt-4 p-4 text-sm sm:text-base leading-relaxed text-[var(--gf-ink)]">
              {eventContent.easterEggs.reward}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              {eventContent.easterEggs.enableCredits && (
                <Link
                  href="/credits"
                  onClick={closeTreasure}
                  className="pixel-btn pixel-btn-diamond px-4 py-2.5 text-sm"
                >
                  {eventContent.easterEggs.treasureModal.creditsButton}
                </Link>
              )}
              <button
                type="button"
                onClick={closeTreasure}
                className="pixel-btn pixel-btn-gold px-4 py-2.5 text-sm"
              >
                {eventContent.easterEggs.treasureModal.closeButton}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
