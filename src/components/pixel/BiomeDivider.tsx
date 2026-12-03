"use client";

import { useEffect, useRef, useState } from "react";
import { eventContent } from "@/content/event";
import { useGameWorld } from "@/components/gamification/GameWorldContext";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

interface BreakParticle {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  color: string;
}

interface FlyingDrop {
  id: number;
  x: number;
  y: number;
  kind: "grass" | "dirt";
}

function CrackOverlay({ stage }: { stage: number }) {
  if (stage <= 0) return null;
  return (
    <svg
      viewBox="0 0 16 16"
      className="pointer-events-none absolute inset-0 h-full w-full pixelated"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {stage >= 1 && (
        <>
          <rect x="7" y="2" width="1" height="3" fill="#090C16" />
          <rect x="8" y="4" width="2" height="1" fill="#090C16" />
        </>
      )}
      {stage >= 2 && (
        <>
          <rect x="6" y="5" width="2" height="2" fill="#090C16" />
          <rect x="4" y="6" width="2" height="1" fill="#090C16" />
        </>
      )}
      {stage >= 3 && (
        <>
          <rect x="8" y="7" width="2" height="3" fill="#090C16" />
          <rect x="10" y="9" width="3" height="1" fill="#090C16" />
          <rect x="3" y="8" width="2" height="2" fill="#090C16" />
        </>
      )}
      {stage >= 4 && (
        <>
          <rect x="5" y="10" width="2" height="3" fill="#090C16" />
          <rect x="9" y="11" width="2" height="3" fill="#090C16" />
          <rect x="2" y="11" width="2" height="2" fill="#090C16" />
        </>
      )}
      {stage >= 5 && (
        <>
          <rect x="1" y="3" width="3" height="1" fill="#090C16" />
          <rect x="12" y="4" width="3" height="1" fill="#090C16" />
          <rect x="6" y="13" width="4" height="2" fill="#090C16" />
        </>
      )}
    </svg>
  );
}

const DIVIDER_BLOCKS = [0, 1, 2, 3, 4, 5, 6, 7];

export function BiomeDivider() {
  const { collectBlock } = useGameWorld();
  const { isMobileViewport, reducedMotion } = useDeviceCapabilities();
  const enabled = eventContent.easterEggs.enabled && eventContent.easterEggs.enableMining;

  const [cracks, setCracks] = useState<Record<number, number>>({});
  const [broken, setBroken] = useState<Record<number, boolean>>({});
  const [particles, setParticles] = useState<BreakParticle[]>([]);
  const [flyingDrops, setFlyingDrops] = useState<FlyingDrop[]>([]);

  const crackRef = useRef<Record<number, number>>({});
  const brokenRef = useRef<Record<number, boolean>>({});
  const seqRef = useRef(0);
  const holdTimerRef = useRef<number>(0);
  const regenTimersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = regenTimersRef.current;
    return () => {
      window.clearInterval(holdTimerRef.current);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const spawnBreakFX = (clientX: number, clientY: number, kind: "grass" | "dirt") => {
    if (reducedMotion) return;
    const cap = isMobileViewport ? 6 : 12;
    const palette =
      kind === "grass"
        ? ["#5DAE3B", "#77D952", "#7A4B2A"]
        : ["#7A4B2A", "#96613B", "#57331A"];

    const nextParticles: BreakParticle[] = Array.from({ length: cap }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / cap;
      const dist = 18 + (idx % 3) * 8;
      seqRef.current += 1;
      return {
        id: seqRef.current,
        x: clientX,
        y: clientY,
        dx: Math.round(Math.cos(angle) * dist),
        dy: Math.round(Math.sin(angle) * dist - 14),
        color: palette[idx % palette.length],
      };
    });

    seqRef.current += 1;
    const dropId = seqRef.current;

    setParticles((prev) => [...prev, ...nextParticles].slice(-cap));
    setFlyingDrops((prev) => [...prev, { id: dropId, x: clientX, y: clientY, kind }].slice(-4));

    const t1 = window.setTimeout(() => {
      setParticles((prev) =>
        prev.filter((p) => !nextParticles.some((np) => np.id === p.id))
      );
      setFlyingDrops((prev) => prev.filter((d) => d.id !== dropId));
    }, 520);
    regenTimersRef.current.push(t1);
  };

  const finishBreak = (index: number, clientX: number, clientY: number) => {
    const kind: "grass" | "dirt" = index % 2 === 0 ? "grass" : "dirt";
    crackRef.current[index] = 0;
    brokenRef.current[index] = true;
    setCracks({ ...crackRef.current });
    setBroken({ ...brokenRef.current });
    spawnBreakFX(clientX, clientY, kind);
    collectBlock(kind);

    const regen = window.setTimeout(() => {
      brokenRef.current[index] = false;
      setBroken({ ...brokenRef.current });
    }, 3600);
    regenTimersRef.current.push(regen);
  };

  const advanceCrack = (index: number, clientX: number, clientY: number, stepBy = 2) => {
    if (!enabled || brokenRef.current[index]) return;
    const next = (crackRef.current[index] ?? 0) + stepBy;
    if (next >= 5) {
      window.clearInterval(holdTimerRef.current);
      finishBreak(index, clientX, clientY);
      return;
    }
    crackRef.current[index] = next;
    setCracks({ ...crackRef.current });
  };

  const handlePointerDown = (index: number, e: React.PointerEvent<HTMLDivElement>) => {
    if (!enabled || brokenRef.current[index]) return;
    const x = e.clientX;
    const y = e.clientY;
    advanceCrack(index, x, y, 2);

    if (e.pointerType === "mouse") {
      window.clearInterval(holdTimerRef.current);
      holdTimerRef.current = window.setInterval(() => {
        advanceCrack(index, x, y, 1);
      }, 95);
    }
  };

  const handlePointerStop = () => {
    window.clearInterval(holdTimerRef.current);
  };

  return (
    <div
      className="relative h-8 w-full select-none overflow-hidden border-y-2 border-[var(--gf-border-frame)] bg-[#7A4B2A]"
      aria-hidden="true"
    >
      {/* Dirt pixel base */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #57331A 25%, transparent 25%), linear-gradient(90deg, transparent 55%, #96613B 55%, #96613B 75%, transparent 75%)",
          backgroundSize: "32px 12px",
          backgroundPosition: "0 16px, 16px 20px",
        }}
      />

      {/* Grass top edge */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-3 bg-[#5DAE3B] shadow-[0_3px_0_#3F7E24]"
        style={{
          backgroundImage:
            "linear-gradient(90deg, #77D952 0 15%, #5DAE3B 15% 45%, #3F7E24 45% 58%, #5DAE3B 58% 85%, #77D952 85% 100%)",
          backgroundSize: "64px 8px",
        }}
      />

      {/* Interactive breakable blocks */}
      {enabled && (
        <div className="relative z-10 mx-auto grid h-full max-w-6xl grid-cols-8 gap-1 px-2">
          {DIVIDER_BLOCKS.map((idx) => {
            const isBroken = Boolean(broken[idx]);
            const stage = cracks[idx] ?? 0;
            return (
              <div
                key={idx}
                onPointerDown={(e) => handlePointerDown(idx, e)}
                onPointerUp={handlePointerStop}
                onPointerLeave={handlePointerStop}
                onPointerCancel={handlePointerStop}
                className={`relative h-full cursor-pointer transition-opacity duration-200 ${
                  isBroken
                    ? "opacity-15 bg-[#090C16]"
                    : "hover:bg-white/10 active:scale-95"
                }`}
              >
                <CrackOverlay stage={stage} />
              </div>
            );
          })}
        </div>
      )}

      {/* Block-break pixel sparks (capped <= 12 / 6 on mobile) */}
      {particles.length > 0 && (
        <div className="pointer-events-none fixed inset-0 z-[75]">
          {particles.map((p) => (
            <span
              key={p.id}
              className="fixed h-2 w-2"
              style={{
                left: 0,
                top: 0,
                backgroundColor: p.color,
                transform: `translate3d(${p.x + p.dx}px, ${p.y + p.dy}px, 0)`,
                opacity: 0.9,
                transition: "transform 400ms cubic-bezier(0.16, 1, 0.3, 1), opacity 400ms linear",
              }}
            />
          ))}
        </div>
      )}

      {/* Floating item drop gliding downward toward hotbar */}
      {flyingDrops.length > 0 && (
        <div className="pointer-events-none fixed inset-0 z-[75]">
          {flyingDrops.map((drop) => (
            <span
              key={drop.id}
              className="fixed h-4 w-4 border border-[#090C16]"
              style={{
                left: 0,
                top: 0,
                backgroundColor: drop.kind === "grass" ? "#5DAE3B" : "#7A4B2A",
                transform: `translate3d(${drop.x}px, ${drop.y + 42}px, 0) scale(0.9)`,
                opacity: 0,
                transition: "transform 480ms cubic-bezier(0.16, 1, 0.3, 1), opacity 480ms ease-out",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
