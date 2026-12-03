"use client";

import { eventContent } from "@/content/event";
import { useGameWorld } from "@/components/gamification/GameWorldContext";
import { PixelDiamondOre } from "@/components/pixel/PixelIcons";

export function DiamondOreSpot({
  diamondId,
  className = "",
}: {
  diamondId: string;
  className?: string;
}) {
  const { foundDiamonds, collectDiamond } = useGameWorld();

  if (!eventContent.easterEggs.enabled || !eventContent.easterEggs.enableDiamonds) {
    return null;
  }

  const found = foundDiamonds.includes(diamondId);

  return (
    <button
      type="button"
      onClick={() => collectDiamond(diamondId)}
      aria-label={
        found
          ? `Collected hidden diamond ore (${diamondId})`
          : `Mine hidden diamond ore (${diamondId})`
      }
      title={found ? "Diamond ore collected!" : "Hidden diamond ore"}
      className={`group inline-flex h-11 w-11 items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95 ${className}`}
    >
      {found ? (
        <span
          className="h-4 w-4 border border-[#4AEDD9]/40 bg-[#151B2E]/60 opacity-45"
          aria-hidden="true"
        />
      ) : (
        <span className="animate-ore-glint inline-flex p-0.5 shadow-[0_0_8px_rgba(74,237,217,0.35)]">
          <PixelDiamondOre className="h-5 w-5" />
        </span>
      )}
    </button>
  );
}
