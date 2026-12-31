"use client";

import { useEffect, useRef, useState } from "react";
import { useGameWorld } from "@/components/gamification/GameWorldContext";
import { PixelGrassBlock } from "@/components/pixel/PixelIcons";
import { eventContent } from "@/content/event";

export function NavbarSection() {
  const { registerLogoTap, openTermsModal } = useGameWorld();
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDetailsElement>(null);
  const [activeHref, setActiveHref] = useState<string>("#hero");

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const syncNavHeight = () => {
      const h = Math.ceil(header.getBoundingClientRect().height);
      if (h > 0) {
        document.documentElement.style.setProperty("--nav-h", `${h}px`);
      }
    };
    syncNavHeight();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", syncNavHeight);
      return () => window.removeEventListener("resize", syncNavHeight);
    }
    const ro = new ResizeObserver(syncNavHeight);
    ro.observe(header);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const ids = eventContent.nav.items.map((item) => item.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length || !window.IntersectionObserver) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-72px 0px -40% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
  };

  const links = eventContent.nav.items.map(({ href, label }) => (
    <li key={href}>
      <a
        href={href}
        aria-current={activeHref === href ? "location" : undefined}
        onClick={() => {
          closeMenu();
          setActiveHref(href);
        }}
        className="flex min-h-11 items-center px-4 font-medium text-[var(--gf-ink-muted)] hover:bg-[var(--gf-bg-alt)] aria-[current=location]:bg-[#5DAE3B] aria-[current=location]:text-[#090C16] lg:min-h-10 lg:text-sm"
      >
        {label}
      </a>
    </li>
  ));

  return (
    <header
      ref={headerRef}
      className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-[max(0.75rem,env(safe-area-inset-top))]"
    >
      <nav aria-label="Primary navigation" className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <div className="pixel-panel pointer-events-auto flex items-center p-1">
          <a
            href="#hero"
            onClick={() => {
              closeMenu();
              registerLogoTap();
            }}
            aria-label="GameForge home"
            className="inline-flex min-h-10 items-center gap-2 px-2"
          >
            <PixelGrassBlock className="size-6" />
            <span className="font-display-pixel text-xs text-[var(--gf-accent-gold)] lg:hidden">
              {eventContent.brand.wordmark}
            </span>
          </a>
          <ul className="hidden lg:flex">{links}</ul>
        </div>

        <button
          type="button"
          onClick={() => openTermsModal()}
          className="pixel-btn pixel-btn-gold pointer-events-auto px-5 py-2.5 text-sm max-lg:!hidden"
        >
          {eventContent.nav.cta.label}
        </button>

        <details
          ref={menuRef}
          className="group pointer-events-auto lg:hidden"
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              closeMenu();
              menuRef.current?.querySelector("summary")?.focus();
            }
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
          }}
        >
          <summary className="pixel-btn pixel-btn-stone list-none px-4 text-sm [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">Menu</span>
            <span className="hidden group-open:inline">Close</span>
          </summary>
          <div className="pixel-panel absolute top-full right-4 mt-2 max-h-[calc(100dvh-10rem)] w-[min(20rem,92vw)] overflow-y-auto p-3">
            <ul>{links}</ul>
            <div className="flex gap-4 px-4">
              {eventContent.footer.links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer"
                  className="py-3 text-sm text-[var(--gf-accent-cyan)]">
                  {link.label}
                </a>
              ))}
            </div>
            <button
              type="button"
              className="pixel-btn pixel-btn-gold w-full"
              onClick={() => {
                closeMenu();
                menuRef.current?.querySelector("summary")?.focus();
                openTermsModal();
              }}
            >
              {eventContent.nav.cta.label}
            </button>
          </div>
        </details>
      </nav>
    </header>
  );
}
