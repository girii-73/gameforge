"use client";

import dynamic from "next/dynamic";
import { useGameWorld } from "@/components/gamification/GameWorldContext";
import { MobileStickyRegisterBar } from "./MobileStickyRegisterBar";

const WorldEffects = dynamic(
  () => import("@/components/gamification/WorldEffects").then((m) => m.WorldEffects),
  { ssr: false }
);
const TermsModal = dynamic(
  () => import("@/components/ui/TermsModal").then((m) => m.TermsModal),
  {
    loading: () => (
      <div role="status" className="fixed inset-0 z-[100] grid place-items-center bg-[#090C16]/90 text-white">
        Loading terms…
      </div>
    ),
  }
);

export function ClientOverlays() {
  const { weather, gamemode, consoleOpen, termsOpen, termsViewOnly, closeTermsModal } = useGameWorld();
  return (
    <>
      <MobileStickyRegisterBar />
      {(consoleOpen !== null || weather === "snow" || gamemode === "creative") && <WorldEffects />}
      {termsOpen && <TermsModal viewOnly={termsViewOnly} onClose={closeTermsModal} />}
    </>
  );
}
