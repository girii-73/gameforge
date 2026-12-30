"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { eventContent } from "@/content/event";
import { useGameWorld } from "@/components/gamification/GameWorldContext";
import { PixelForgeMob } from "@/components/pixel/PixelIcons";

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
  "venue",
  "mentors",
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
  "/tp venue",
  "/tp mentors",
  "/tp faq",
  "/tp respawn",
  "/gamemode creative",
  "/gamemode survival",
  "/summon forge-golem",
  "/summon spark-beetle",
  "/seed",
  "/register",
];

export function WorldEffects() {
  const {
    weather,
    consoleOpen,
    gamemode,
    allowEffects,
    setTheme,
    setWeather,
    setGamemode,
    closeConsole,
    openTermsModal,
  } = useGameWorld();
  const [mob, setMob] = useState<string | null>(null);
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
        "Commands: /help, /time set day|night, /weather clear|snow, /tp <section>, /gamemode creative|survival, /summon <mob>, /seed, /register",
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
        document.getElementById(target)?.scrollIntoView();
        appendLog(`Teleported to #${target}.`, "success");
        closeConsole();
      } else {
        appendLog(`Unknown section "${arg1}". Try: ${SECTION_TARGETS.join(", ")}`, "error");
      }
      return;
    }

    if (cmd === "/gamemode" && (arg1 === "creative" || arg1 === "survival")) {
      setGamemode(arg1);
      appendLog(arg1 === "creative" ? eventContent.easterEggs.creativeMessage : "Survival mode enabled.", "success");
      return;
    }

    if (cmd === "/summon") {
      setMob(arg1 || "forge-golem");
      appendLog(`Summoned ${arg1 || "forge-golem"}. Tap it to pop!`, "success");
      closeConsole();
      return;
    }

    if (cmd === "/seed") {
      appendLog(`Seed: [${eventContent.easterEggs.seed}]`, "success");
      return;
    }

    if (cmd === "/register") {
      appendLog("Opening Terms & Conditions...", "success");
      closeConsole();
      openTermsModal(false);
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

  return (
    <>
      {gamemode === "creative" && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-10 hidden md:block">
          <span className="absolute top-[18%] left-[6%] size-2.5 bg-[#FCDB05] animate-voxel-bob" />
          <span className="absolute top-[38%] right-[5%] size-2.5 bg-[#4AEDD9] animate-voxel-bob-slow" />
          <span className="absolute top-[68%] left-[9%] size-2.5 bg-[#5DAE3B] animate-voxel-bob-slow" />
          <span className="absolute top-[82%] right-[8%] size-2.5 bg-[#F97316] animate-voxel-bob" />
        </div>
      )}

      {/* Weather Overlay (/weather snow) */}
      {weather === "snow" && (
        <div className="pointer-events-none fixed inset-0 z-30" aria-hidden="true">
          {allowEffects ? (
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

      {mob && (
        <div className="fixed bottom-[84px] lg:bottom-14 left-[6%] z-[65] pointer-events-none">
          <button
            type="button"
            onClick={() => setMob(null)}
            aria-label={`Tap wandering ${mob}`}
            className="pointer-events-auto inline-flex min-h-[48px] min-w-[48px] flex-col items-center justify-center p-1 cursor-pointer animate-sprite-step hover:scale-110 transition-transform"
          >
            <PixelForgeMob variant={mob} className="w-11 h-11" />
            <span className="mt-0.5 bg-[#090C16]/90 px-1.5 py-0.5 font-display-pixel text-[8px] text-[#FCDB05]">
              TAP!
            </span>
          </button>
        </div>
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
    </>
  );
}
