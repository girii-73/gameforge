"use client";

import Stepper, { Step } from "@/components/Stepper";
import { eventContent } from "@/content/event";

export function RulebookSection() {
  return (
    <section
      id="rulebook"
      className="relative bg-[#111626] px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#C0392B] px-3 py-1 font-display-pixel text-[10px] text-[#FFFFFF] shadow-[3px_3px_0_#090C16]">
            {eventContent.rulebook.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-lg sm:text-2xl text-[#F4F7FF] leading-relaxed">
            {eventContent.rulebook.heading}
          </h2>
          <p className="mt-2 font-sub-pixel text-base sm:text-lg text-[#B8C3DC]">
            {eventContent.rulebook.subheading}
          </p>
        </div>

        <div className="gf-voxel-scope pixel-panel p-4 sm:p-8 bg-[#151B2E]">
          <Stepper
            initialStep={1}
            indicator="numbers"
            orientation="horizontal"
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
                <p className="font-display-pixel text-xs sm:text-sm text-[#5DAE3B]">
                  {eventContent.rulebook.completedHeading}
                </p>
                <p className="mt-3 text-sm sm:text-base text-[#F4F7FF]">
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
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[#263152] pb-3">
                    <h3 className="font-display-pixel text-sm sm:text-base text-[#FCDB05]">
                      {chapter.title}
                    </h3>
                    <span className="font-sub-pixel text-sm text-[#4AEDD9]">
                      {chapter.subtitle}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {chapter.rules.map((rule) => (
                      <li
                        key={rule}
                        className="flex items-start gap-3 text-sm sm:text-base leading-relaxed text-[#F4F7FF]"
                      >
                        <span
                          className="mt-2 h-2 w-2 shrink-0 bg-[#5DAE3B]"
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
