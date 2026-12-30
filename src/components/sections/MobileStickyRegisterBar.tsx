"use client";

import { useEffect, useState } from "react";
import { useGameWorld } from "@/components/gamification/GameWorldContext";
import { eventContent } from "@/content/event";

export function MobileStickyRegisterBar() {
  const { openTermsModal } = useGameWorld();
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setHidden(visible.size > 0);
    });
    document.querySelectorAll("#hero, #respawn").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      inert={hidden}
      className={`lg:hidden fixed inset-x-0 bottom-0 z-40 border-t-2 border-[var(--gf-border-frame)] bg-[var(--gf-hud-bg)] px-4 pt-2.5 safe-bottom-pad transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        hidden
          ? "translate-y-full opacity-0 pointer-events-none"
          : "translate-y-0 opacity-100"
      }`}
    >
      <button
        type="button"
        onClick={() => openTermsModal(false)}
        className="pixel-btn pixel-btn-grass min-h-[44px] w-full py-2.5 text-sm whitespace-nowrap"
      >
        {eventContent.nav.cta.label}
      </button>
    </div>
  );
}
