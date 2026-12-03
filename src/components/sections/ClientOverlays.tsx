"use client";

import dynamic from "next/dynamic";

const HotbarAndEggsOverlay = dynamic(
  () =>
    import("@/components/gamification/HotbarAndEggsOverlay").then(
      (m) => m.HotbarAndEggsOverlay
    ),
  { ssr: false }
);
const MobileStickyRegisterBar = dynamic(
  () =>
    import("@/components/sections/MobileStickyRegisterBar").then(
      (m) => m.MobileStickyRegisterBar
    ),
  { ssr: false }
);
const TermsModal = dynamic(
  () => import("@/components/ui/TermsModal").then((m) => m.TermsModal),
  { ssr: false }
);

export function ClientOverlays() {
  return (
    <>
      <MobileStickyRegisterBar />
      <HotbarAndEggsOverlay />
      <TermsModal />
    </>
  );
}
