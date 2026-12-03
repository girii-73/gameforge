"use client";

import { useEffect, useState } from "react";
import PillNav, { type PillNavItem } from "@/components/PillNav";
import StaggeredMenu from "@/components/StaggeredMenu";
import { PixelGrassBlock } from "@/components/pixel/PixelIcons";
import { eventContent } from "@/content/event";

export function NavbarSection() {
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
    link: link.href,
  }));

  return (
    <>
      {/* Desktop PillNav + Register Block Button */}
      <header className="hidden lg:block fixed top-9 left-0 right-0 z-40 px-4 pt-2 pointer-events-none">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div className="gf-voxel-scope pointer-events-auto border-2 border-[#090C16] bg-[#151B2E]/95 shadow-[4px_4px_0_#090C16]">
            <PillNav
              logo={<PixelGrassBlock className="w-6 h-6" />}
              logoAlt={eventContent.brand.name}
              logoHref="#hero"
              items={pillItems}
              activeHref={activeHref}
              onItemClick={(item) => {
                if (item.href) setActiveHref(item.href);
              }}
              theme="dark"
              layout="joined"
              size="md"
              surface="solid"
              itemStyle="plain"
              hoverEffect="glide"
              indicator="pill"
              barColor="#151B2E"
              textColor="#B8C3DC"
              highlightColor="#5DAE3B"
              highlightTextColor="#090C16"
              intro={false}
              collapse="never"
              ariaLabel="Primary navigation"
            />
          </div>

          <a
            href={eventContent.nav.cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-btn pixel-btn-gold pointer-events-auto px-5 py-2.5 text-sm"
          >
            {eventContent.nav.cta.label}
          </a>
        </div>
      </header>

      {/* Mobile / Tablet StaggeredMenu */}
      <div className="lg:hidden fixed top-[30px] left-0 right-0 z-40 pointer-events-none">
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
          cta={eventContent.nav.cta}
          logo={
            <a href="#hero" className="inline-flex items-center gap-2 text-decoration-none">
              <PixelGrassBlock className="w-7 h-7" />
              <span className="font-display-pixel text-xs text-[#FCDB05]">
                {eventContent.brand.wordmark}
              </span>
            </a>
          }
        />
      </div>
    </>
  );
}
