"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import SpringCheck from "@/components/SpringCheck";
import { useGameWorld } from "@/components/gamification/GameWorldContext";
import { PixelBookIcon } from "@/components/pixel/PixelIcons";
import { eventContent } from "@/content/event";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function TermsModalInner({
  viewOnly,
  onClose,
}: {
  viewOnly: boolean;
  onClose: () => void;
}) {
  const { reducedMotion } = useDeviceCapabilities();
  const [unlocked, setUnlocked] = useState(viewOnly);
  const [agreed, setAgreed] = useState(false);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const unlockedRef = useRef(viewOnly);

  const evaluateScroll = useCallback(() => {
    if (viewOnly || unlockedRef.current) return;
    const el = scrollRef.current;
    if (!el) return;
    const remaining = el.scrollHeight - el.scrollTop - el.clientHeight;
    if (remaining <= 8) {
      unlockedRef.current = true;
      setUnlocked(true);
    }
  }, [viewOnly]);

  // Initial scroll-fit check (unlocks right away if terms fit without scrolling) + resize check
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      evaluateScroll();
      scrollRef.current?.focus();
    });

    const el = scrollRef.current;
    const ro =
      el && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => evaluateScroll())
        : null;
    if (el && ro) ro.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
    };
  }, [evaluateScroll]);

  // Strict keyboard focus trap inside dialog
  const handleDialogKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      onClose();
      return;
    }

    if (e.key !== "Tab") return;
    const container = dialogRef.current;
    if (!container) return;

    const focusables = Array.from(
      container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
    ).filter((node) => node.offsetParent !== null || getComputedStyle(node).position === "fixed");

    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement as HTMLElement | null;

    if (e.shiftKey) {
      if (!active || active === first || !container.contains(active)) {
        e.preventDefault();
        last.focus();
      }
    } else if (!active || active === last || !container.contains(active)) {
      e.preventDefault();
      first.focus();
    }
  };

  const hasFormUrl = Boolean(eventContent.registration.formUrl.trim());

  return (
    <div
      className="fixed inset-0 z-[100] flex items-stretch justify-center bg-[#090C16]/88 p-0 sm:items-center sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="terms-modal-title"
        aria-describedby="terms-modal-desc"
        onKeyDown={handleDialogKeyDown}
        className="gf-voxel-scope flex h-[100dvh] w-full flex-col overflow-hidden border-0 bg-[var(--gf-surface)] pt-[env(safe-area-inset-top)] sm:h-auto sm:max-h-[88dvh] sm:max-w-2xl sm:border-2 sm:border-[#7A4B2A] sm:pt-0 sm:shadow-[inset_4px_4px_0_0_var(--gf-bevel-light),inset_-4px_-4px_0_0_var(--gf-bevel-dark),6px_6px_0_0_#090C16]"
      >
        {/* Pixel book spine accent */}
        <div
          className="h-2.5 w-full shrink-0 border-b-2 border-[#090C16] bg-[#7A4B2A] flex items-center justify-end pr-8"
          aria-hidden="true"
        >
          <span className="h-full w-10 bg-[#FCDB05] border-x-2 border-[#090C16]" />
        </div>

        {/* Book Header */}
        <div className="shrink-0 flex items-start justify-between gap-3 border-b-2 border-[var(--gf-border-subtle)] bg-[var(--gf-surface-elevated)] px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="flex items-start gap-3 min-w-0">
            <PixelBookIcon className="mt-0.5 w-8 h-8" />
            <div className="min-w-0">
              <span className="inline-block border border-[#090C16] bg-[#5DAE3B] px-2 py-0.5 font-display-pixel text-[9px] text-[#090C16]">
                {eventContent.terms.badge}
              </span>
              <h2
                id="terms-modal-title"
                className="mt-1.5 font-display-pixel text-sm sm:text-base text-[var(--gf-ink)] leading-snug"
              >
                {eventContent.terms.heading}
              </h2>
              <p
                id="terms-modal-desc"
                className="mt-1 font-sans text-xs sm:text-sm text-[var(--gf-ink-muted)]"
              >
                {eventContent.terms.subheading}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Terms and Conditions modal"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center border-2 border-[var(--gf-border-frame)] bg-[var(--gf-surface)] px-3 font-display-pixel text-[10px] text-[var(--gf-ink)] hover:border-[#FCDB05] hover:text-[#FCDB05] cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Book Page Content (Lenis prevented cleanly) */}
        <div className="flex-1 min-h-0 flex flex-col p-3 sm:p-5 bg-[var(--gf-bg)]">
          <div
            ref={scrollRef}
            tabIndex={0}
            role="region"
            aria-label="GameForge Terms and Conditions text"
            data-lenis-prevent
            onScroll={evaluateScroll}
            className="pixel-slot flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-5 focus-visible:outline-3 focus-visible:outline-[#FCDB05]"
          >
            <ol className="space-y-3 font-sans text-sm sm:text-base leading-[1.65] text-[var(--gf-ink)]">
              {eventContent.terms.items.map((clause) => (
                <li
                  key={clause.id}
                  className="border-b border-[var(--gf-border-subtle)]/70 pb-3 last:border-b-0 last:pb-0"
                >
                  <span className="font-sub-pixel font-bold text-[var(--gf-accent-gold)]">
                    {clause.id}. {clause.title}:
                  </span>{" "}
                  <span className="text-[var(--gf-ink-muted)]">{clause.body}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Sticky Footer: Gate Checkbox + Animated Register Button OR View-only Close */}
        <div className="shrink-0 border-t-2 border-[var(--gf-border-subtle)] bg-[var(--gf-surface-elevated)] px-4 pt-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:px-6 sm:pb-4">
          {viewOnly ? (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="pixel-btn pixel-btn-stone min-h-[44px] w-full sm:w-auto px-6 py-2.5 text-sm"
              >
                {eventContent.terms.closeLabel}
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="sr-only" aria-live="polite">
                {unlocked ? eventContent.terms.unlockedAnnouncement : ""}
              </div>

              {!unlocked && (
                <p className="font-sans text-xs sm:text-sm font-bold text-[var(--gf-accent-gold)]">
                  {eventContent.terms.scrollHint}
                </p>
              )}

              <SpringCheck
                label={eventContent.terms.checkboxLabel}
                checked={agreed}
                onChange={setAgreed}
                disabled={!unlocked}
                boxSize={24}
                boxRadius={0}
                fontSize={15}
                strike="none"
                doneOpacity={1}
                color="var(--gf-ink)"
                fillColor="#5DAE3B"
                checkColor="#090C16"
                className="w-full font-sans"
              />

              <AnimatePresence initial={false}>
                {agreed && (
                  <motion.div
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="pt-1"
                  >
                    {hasFormUrl ? (
                      <a
                        href={eventContent.registration.formUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={onClose}
                        className="pixel-btn pixel-btn-grass min-h-[44px] w-full px-6 py-2.5 text-sm sm:text-base"
                      >
                        {eventContent.registration.openLabel}
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="pixel-btn pixel-btn-stone min-h-[44px] w-full px-6 py-2.5 text-sm sm:text-base opacity-65 cursor-not-allowed"
                      >
                        {eventContent.registration.closedLabel}
                      </button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function TermsModal() {
  const { termsOpen, termsViewOnly, termsSession, closeTermsModal } = useGameWorld();

  if (!termsOpen) return null;

  return (
    <TermsModalInner
      key={termsSession}
      viewOnly={termsViewOnly}
      onClose={closeTermsModal}
    />
  );
}
