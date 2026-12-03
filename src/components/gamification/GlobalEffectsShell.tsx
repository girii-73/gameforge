"use client";

import type { ReactNode } from "react";
import ClickSpark from "@/components/ClickSpark";
import TargetCursor from "@/components/TargetCursor";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { soundEngine } from "@/lib/sound";

export function GlobalEffectsShell({ children }: { children: ReactNode }) {
  const { isFinePointerDesktop, reducedMotion } = useDeviceCapabilities();

  return (
    <ClickSpark
      shape="square"
      sparkColor={["#5DAE3B", "#7A4B2A", "#FCDB05"]}
      sparkSize={10}
      sparkWidth={4}
      sparkRadius={34}
      sparkCount={10}
      gravity={1.1}
      duration={460}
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
