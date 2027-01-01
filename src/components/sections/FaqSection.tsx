"use client";

import { useState } from "react";
import { UnityDownloadLinks } from "@/components/ui/UnityDownloadLinks";
import { eventContent } from "@/content/event";

export function FaqSection() {
  // Closed by default for compact mobile scannability
  const [openSlot, setOpenSlot] = useState<string | null>(null);

  const toggle = (slot: string) => {
    setOpenSlot((prev) => (prev === slot ? null : slot));
  };

  return (
    <section
      id="faq"
      className="relative bg-[var(--gf-bg-alt)] px-4 py-14 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#7A4B2A] px-3 py-1 font-display-pixel text-[10px] text-[#F4F7FF] shadow-[3px_3px_0_#090C16]">
            {eventContent.faq.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-[clamp(1rem,4vw,1.5rem)] text-[var(--gf-ink)] leading-snug">
            {eventContent.faq.heading}
          </h2>
          <p className="mt-2 font-sans text-base sm:text-lg text-[var(--gf-ink-muted)]">
            {eventContent.faq.subheading}
          </p>
        </div>

        <div className="space-y-3" role="region" aria-label={eventContent.faq.heading}>
          {eventContent.faq.items.map((item) => {
            const isOpen = openSlot === item.slot;
            const panelId = `faq-panel-${item.slot}`;
            const buttonId = `faq-btn-${item.slot}`;

            return (
              <div key={item.slot} className="pixel-slot overflow-hidden">
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(item.slot)}
                    className="flex min-h-[52px] w-full items-center justify-between gap-4 p-4 sm:p-5 text-left transition-colors hover:bg-[var(--gf-surface-elevated)]/60 cursor-pointer"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#090C16] bg-[#1C243C] font-display-pixel text-[10px] text-[#FCDB05]">
                        {item.slot}
                      </span>
                      <span className="font-sans text-base sm:text-lg font-bold text-[var(--gf-ink)]">
                        {item.question}
                      </span>
                    </span>
                    <span
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#090C16] bg-[#5DAE3B] font-display-pixel text-xs text-[#090C16]"
                      aria-hidden="true"
                    >
                      {isOpen ? "-" : "+"}
                    </span>
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="border-t-2 border-[var(--gf-border-subtle)] bg-[var(--gf-surface)] px-4 py-4 sm:px-5 sm:pl-16 text-base leading-relaxed text-[var(--gf-ink-muted)]"
                  >
                    <p>{item.answer}</p>
                    {item.slot === "02" && (
                      <UnityDownloadLinks className="mt-4 items-start" />
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
