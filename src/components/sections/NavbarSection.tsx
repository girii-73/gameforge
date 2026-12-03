"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { PillNavItem } from "@/components/PillNav";
import { useGameWorld } from "@/components/gamification/GameWorldContext";
import { PixelGrassBlock } from "@/components/pixel/PixelIcons";
import { eventContent } from "@/content/event";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

const PillNav = dynamic(() => import("@/components/PillNav"), { ssr: false });
const StaggeredMenu = dynamic(() => import("@/components/StaggeredMenu"), { ssr: false });

export function NavbarSection() {
  const { theme, registerLogoTap, scrollToTarget, openTermsModal } = useGameWorld();
  const { mounted, isMobileViewport } = useDeviceCapabilities();
  const [activeHref, setActiveHref] = useState<string>(eventContent.nav.items[0]?.href ?? "#hero");

  useEffect(() => {
    const ids = eventContent.nav.items.map((item) => item.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const pillItems: PillNavItem[] = eventContent.nav.items.map((item) => ({
    label: item.label,
    href: item.href,
    ariaLabel: item.label,
  }));

  const staggeredItems = eventContent.nav.items.map((item) => ({
    label: item.label,
    ariaLabel: `Jump to ${item.label}`,
    link: item.href,
  }));

  const staggeredSocials = eventContent.footer.links.map((link) => ({
    label: link.label,
    icon: link.icon,
    link: link.href,
  }));

  return (
    <>
      {/* Desktop PillNav + Register Block Button (only mounted on desktop) */}
      {mounted && !isMobileViewport && (
        <header className="hidden lg:block fixed top-9 left-0 right-0 z-40 px-4 pt-2 pointer-events-none">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
            <div className="gf-voxel-scope pointer-events-auto border-2 border-[var(--gf-border-frame)] bg-[var(--gf-surface)] shadow-[4px_4px_0_var(--gf-border-frame)]">
              <PillNav
                logo={
                  <span
                    onClick={(e) => {
                      e.preventDefault();
                      registerLogoTap();
                      scrollToTarget("#hero");
                    }}
                  >
                    <PixelGrassBlock className="w-6 h-6" />
                  </span>
                }
                logoAlt="GameForge home"
                logoHref="#hero"
                items={pillItems}
                activeHref={activeHref}
                onItemClick={(item, _idx, e) => {
                  if (item.href?.startsWith("#")) {
                    e.preventDefault();
                    setActiveHref(item.href);
                    scrollToTarget(item.href);
                  }
                }}
                theme={theme === "day" ? "light" : "dark"}
                layout="joined"
                size="md"
                surface="solid"
                itemStyle="plain"
                hoverEffect="glide"
                indicator="pill"
                barColor={theme === "day" ? "#FFFFFF" : "#151B2E"}
                textColor={theme === "day" ? "#314361" : "#B8C3DC"}
                highlightColor="#5DAE3B"
                highlightTextColor="#090C16"
                intro={false}
                collapse="never"
                ariaLabel="Primary navigation"
              />
            </div>

            <button
              type="button"
              onClick={() => openTermsModal(false)}
              className="pixel-btn pixel-btn-gold pointer-events-auto px-5 py-2.5 text-sm"
            >
              {eventContent.nav.cta.label}
            </button>
          </div>
        </header>
      )}

      {/* Mobile / Tablet StaggeredMenu */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 pointer-events-none">
        <StaggeredMenu
          position="right"
          isFixed={true}
          items={staggeredItems}
          socialItems={staggeredSocials}
          displaySocials={true}
          displayItemNumbering={true}
          colors={["#1C243C", "#5DAE3B"]}
          accentColor="#4AEDD9"
          menuButtonColor="#F4F7FF"
          openMenuButtonColor="#FCDB05"
          changeMenuColorOnOpen={true}
          cta={{
            label: eventContent.nav.cta.label,
            onClick: () => openTermsModal(false),
          }}
          logo={
            <button
              type="button"
              onClick={() => {
                registerLogoTap();
                scrollToTarget("#hero");
              }}
              aria-label={eventContent.brand.name}
              className="inline-flex min-h-[44px] items-center gap-2 cursor-pointer"
            >
              <PixelGrassBlock className="w-7 h-7" />
              <span className="font-display-pixel text-xs text-[#FCDB05]">
                {eventContent.brand.wordmark}
              </span>
            </button>
          }
        />
      </div>
    </>
  );
}
