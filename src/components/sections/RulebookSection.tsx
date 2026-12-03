"use client";

import { useState } from "react";
import Stepper, { Step } from "@/components/Stepper";
import { eventContent } from "@/content/event";

export function RulebookSection() {
  // Closed by default on mobile accordion
  const [openChapter, setOpenChapter] = useState<string | null>(null);

  const toggleChapter = (id: string) => {
    setOpenChapter((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="rulebook"
      className="relative bg-[var(--gf-bg-alt)] px-4 py-14 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#C0392B] px-3 py-1 font-display-pixel text-[10px] text-[#FFFFFF] shadow-[3px_3px_0_#090C16]">
            {eventContent.rulebook.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-[clamp(1rem,4vw,1.5rem)] text-[var(--gf-ink)] leading-snug">
            {eventContent.rulebook.heading}
          </h2>
          <p className="mt-2 font-sub-pixel text-base sm:text-lg text-[var(--gf-ink-muted)]">
            {eventContent.rulebook.subheading}
          </p>
        </div>

        {/* Mobile: Closed-by-default accordion */}
        <div className="md:hidden space-y-3" role="region" aria-label={eventContent.rulebook.heading}>
          {eventContent.rulebook.steps.map((chapter, idx) => {
            const isOpen = openChapter === chapter.id;
            const panelId = `rulebook-panel-${chapter.id}`;
            const btnId = `rulebook-btn-${chapter.id}`;

            return (
              <div key={chapter.id} className="pixel-slot overflow-hidden">
                <h3 className="m-0">
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleChapter(chapter.id)}
                    className="flex min-h-[52px] w-full items-center justify-between gap-3 p-4 text-left cursor-pointer"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border-2 border-[#090C16] bg-[#C0392B] font-display-pixel text-[10px] text-[#FFFFFF]">
                        0{idx + 1}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-sub-pixel text-lg font-bold text-[var(--gf-ink)]">
                          {chapter.title}
                        </span>
                        <span className="block text-sm text-[var(--gf-ink-muted)]">
                          {chapter.subtitle}
                        </span>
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
                    aria-labelledby={btnId}
                    className="border-t-2 border-[var(--gf-border-subtle)] bg-[var(--gf-bg)] px-4 py-4"
                  >
                    <ul className="space-y-2.5">
                      {chapter.rules.map((rule) => (
                        <li
                          key={rule}
                          className="flex items-start gap-2.5 text-base leading-relaxed text-[var(--gf-ink)]"
                        >
                          <span
                            className="mt-2.5 h-2 w-2 shrink-0 bg-[#5DAE3B]"
                            aria-hidden="true"
                          />
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Tablet & Desktop: Vertical Stepper */}
        <div className="hidden md:block gf-voxel-scope pixel-panel p-6 sm:p-8 bg-[var(--gf-surface)]">
          <Stepper
            initialStep={1}
            indicator="numbers"
            orientation="vertical"
            linear={false}
            frame={false}
            radius={0}
            width="100%"
            theme="dark"
            accentColor="#5DAE3B"
            backButtonText={eventContent.rulebook.backButton}
            nextButtonText={eventContent.rulebook.nextButton}
            completeButtonText={eventContent.rulebook.completeButton}
            completedContent={
              <div className="pixel-slot p-6 text-center">
                <p className="font-display-pixel text-xs sm:text-sm text-[var(--gf-accent-grass)]">
                  {eventContent.rulebook.completedHeading}
                </p>
                <p className="mt-3 text-base text-[var(--gf-ink)]">
                  {eventContent.rulebook.completedBody}
                </p>
              </div>
            }
          >
            {eventContent.rulebook.steps.map((chapter) => (
              <Step
                key={chapter.id}
                title={chapter.title}
                description={chapter.subtitle}
              >
                <div className="pixel-slot mt-2 p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[var(--gf-border-subtle)] pb-3">
                    <h3 className="font-display-pixel text-sm sm:text-base text-[var(--gf-accent-gold)]">
                      {chapter.title}
                    </h3>
                    <span className="font-sub-pixel text-sm text-[var(--gf-accent-cyan)]">
                      {chapter.subtitle}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {chapter.rules.map((rule) => (
                      <li
                        key={rule}
                        className="flex items-start gap-3 text-base leading-relaxed text-[var(--gf-ink)]"
                      >
                        <span
                          className="mt-2.5 h-2 w-2 shrink-0 bg-[#5DAE3B]"
                          aria-hidden="true"
                        />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Step>
            ))}
          </Stepper>
        </div>
      </div>
    </section>
  );
}
