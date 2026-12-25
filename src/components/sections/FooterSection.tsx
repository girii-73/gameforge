"use client";

import Link from "next/link";
import { useGameWorld } from "@/components/gamification/GameWorldContext";
import {
  PixelGrassBlock,
  PixelSocialIcon,
  PixelSunMoonIcon,
} from "@/components/pixel/PixelIcons";
import { eventContent } from "@/content/event";

export function FooterSection() {
  const { theme, toggleTheme, openConsole, openTermsModal, foundDiamonds, registerLogoTap } =
    useGameWorld();
  const isDay = theme === "day";

  return (
    <footer className="border-t-4 border-[#5DAE3B] bg-[var(--gf-navy-deep)] px-4 pt-12 pb-24 lg:pb-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <button
              type="button"
              onClick={registerLogoTap}
              className="flex min-h-[44px] items-center gap-3 cursor-pointer text-left"
              aria-label={eventContent.brand.name}
            >
              <PixelGrassBlock className="w-8 h-8" />
              <span className="font-display-pixel text-sm text-[var(--gf-accent-gold)]">
                {eventContent.brand.wordmark}
              </span>
            </button>
            <p className="mt-3 text-base leading-relaxed text-[var(--gf-ink-muted)]">
              {eventContent.brand.tagline}
            </p>
          </div>

          <div className="space-y-3 text-base">
            <div>
              <p className="font-display-pixel text-[9px] text-[var(--gf-accent-cyan)]">
                {eventContent.footer.organiserLabel}
              </p>
              <p className="mt-1 text-[var(--gf-ink)]">{eventContent.footer.organiser}</p>
            </div>
            <div>
              <p className="font-display-pixel text-[9px] text-[var(--gf-accent-cyan)]">
                {eventContent.footer.venueLabel}
              </p>
              <p className="mt-1 text-[var(--gf-ink)]">{eventContent.footer.venue}</p>
            </div>
            {eventContent.footer.contact.visible && eventContent.footer.contact.value && (
              <div>
                <p className="font-display-pixel text-[9px] text-[var(--gf-accent-cyan)]">
                  {eventContent.footer.contact.label}
                </p>
                <p className="mt-1 text-[var(--gf-ink-muted)]">
                  {eventContent.footer.contact.value}
                </p>
              </div>
            )}
          </div>

          <div>
            <p className="font-display-pixel text-[9px] text-[var(--gf-accent-cyan)]">
              {eventContent.footer.linksHeading}
            </p>
            <ul className="mt-3 flex flex-col gap-1">
              {eventContent.footer.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2.5 font-sub-pixel text-base font-semibold text-[var(--gf-ink)] hover:text-[var(--gf-accent-gold)] underline underline-offset-4 transition-colors"
                  >
                    <PixelSocialIcon icon={link.icon} className="w-5 h-5" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => openTermsModal(true)}
                  className="inline-flex min-h-[44px] items-center font-sub-pixel text-base font-semibold text-[var(--gf-accent-cyan)] hover:text-[var(--gf-accent-gold)] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  {eventContent.terms.footerLinkLabel}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer controls + developer credit + faint easter egg hint */}
        <div className="mt-8 border-t-2 border-[var(--gf-border-subtle)] pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="text-center md:text-left font-sans text-sm text-[var(--gf-ink-muted)] space-y-1.5">
            <p className="leading-relaxed">
              {eventContent.footer.developerCredit.prefix}
              <a
                href={eventContent.footer.developerCredit.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={eventContent.footer.developerCredit.ariaLabel}
                className="font-semibold text-[var(--gf-ink)] underline underline-offset-4 hover:text-[var(--gf-accent-cyan)] focus-visible:outline-2 focus-visible:outline-[#FCDB05] focus-visible:outline-offset-2 transition-colors"
              >
                {eventContent.footer.developerCredit.name}{" "}
                <span aria-hidden="true">{eventContent.footer.developerCredit.emoji}</span>
              </a>
            </p>
            <p>{eventContent.footer.disclaimer}</p>
            {eventContent.easterEggs.enabled && eventContent.easterEggs.enableConsole && (
              <p className="text-xs opacity-60 font-mono">
                {eventContent.easterEggs.footerHint}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-2.5">
            {eventContent.easterEggs.enabled &&
              eventContent.easterEggs.enableCredits &&
              foundDiamonds.length >= 7 && (
                <Link
                  href="/credits"
                  className="inline-flex min-h-[44px] items-center border-2 border-[var(--gf-border-frame)] bg-[var(--gf-surface)] px-3 font-sub-pixel text-xs font-bold text-[var(--gf-accent-cyan)]"
                >
                  {eventContent.easterEggs.credits.badge}
                </Link>
              )}

            {eventContent.easterEggs.enabled && eventContent.easterEggs.enableDayNight && (
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  isDay
                    ? `${eventContent.easterEggs.dayLabel} — switch sky to night mode`
                    : `${eventContent.easterEggs.nightLabel} — switch sky to day mode`
                }
                className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 border-2 border-[var(--gf-border-frame)] bg-[var(--gf-surface)] px-3 font-display-pixel text-[9px] text-[var(--gf-ink)] hover:border-[#4AEDD9] cursor-pointer"
              >
                <PixelSunMoonIcon mode={theme} className="w-4 h-4" />
                <span>
                  {isDay ? eventContent.easterEggs.dayLabel : eventContent.easterEggs.nightLabel}
                </span>
              </button>
            )}

            {eventContent.easterEggs.enabled && eventContent.easterEggs.enableConsole && (
              <button
                type="button"
                onClick={openConsole}
                aria-label="Open command chat"
                title="Open command chat (/)"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border-2 border-[var(--gf-border-frame)] bg-[var(--gf-surface)] px-3 font-mono text-sm font-bold text-[var(--gf-accent-cyan)] opacity-75 hover:opacity-100 cursor-pointer"
              >
                /
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
