"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import ClickSpark from "@/components/ClickSpark";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { soundEngine } from "@/lib/sound";

const TargetCursor = dynamic(() => import("@/components/TargetCursor"), {
  ssr: false,
});

export function GlobalEffectsShell({ children }: { children: ReactNode }) {
  const { isFinePointerDesktop, isMobileViewport, reducedMotion } = useDeviceCapabilities();

  return (
    <ClickSpark
      shape="square"
      sparkColor={["#5DAE3B", "#7A4B2A", "#FCDB05"]}
      sparkSize={isMobileViewport ? 7 : 10}
      sparkWidth={isMobileViewport ? 3 : 4}
      sparkRadius={isMobileViewport ? 24 : 34}
      sparkCount={isMobileViewport ? 6 : 10}
      gravity={1.1}
      duration={400}
      disabled={reducedMotion}
      className="min-h-screen w-full"
    >
      <div
        onPointerDownCapture={() => {
          soundEngine.playClickBlock();
        }}
      >
        {isFinePointerDesktop && (
          <TargetCursor
            targetSelector="a, button, [role='button'], summary, .cursor-target"
            cursorColor="#4AEDD9"
            cursorColorOnTarget="#FCDB05"
            matchRadius={false}
            hideDefaultCursor={true}
            showLabel={false}
            size={28}
            cornerSize={8}
            thickness={2}
            padding={6}
            spinDuration={6}
          />
        )}
        {children}
      </div>
    </ClickSpark>
  );
}
