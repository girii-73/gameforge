"use client";

import { useEffect, useState } from "react";
import { eventContent } from "@/content/event";

export function MobileStickyRegisterBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const respawn = document.getElementById("respawn");
    if (!respawn) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHidden(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(respawn);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`lg:hidden fixed inset-x-0 bottom-0 z-40 border-t-2 border-[var(--gf-border-frame)] bg-[var(--gf-hud-bg)] px-4 pt-2.5 safe-bottom-pad transition-[transform,opacity] duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        hidden
          ? "translate-y-full opacity-0 pointer-events-none"
          : "translate-y-0 opacity-100"
      }`}
    >
      <a
        href={eventContent.nav.cta.href}
        target="_blank"
        rel="noopener noreferrer"
        className="pixel-btn pixel-btn-grass w-full py-2.5 text-sm"
      >
        {eventContent.nav.cta.label} · {eventContent.hero.locationLine.split(",")[0]}
      </a>
    </div>
  );
}
