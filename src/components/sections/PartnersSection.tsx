import { eventContent } from "@/content/event";

export function PartnersSection() {
  return (
    <section
      id="partners"
      aria-label="Organiser and host campus"
      className="relative bg-[var(--gf-bg-alt)] px-4 py-10 sm:px-6 sm:py-12"
    >
      <div className="mx-auto max-w-5xl">
        <div className="pixel-panel bg-[var(--gf-surface)] px-5 py-4 sm:px-6 sm:py-4 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="border border-[#090C16] bg-[#5DAE3B] px-2 py-0.5 font-display-pixel text-[9px] text-[#090C16]">
              {eventContent.organiserStrip.organiserLabel}
            </span>
            <span className="font-sans text-sm sm:text-base font-semibold text-[var(--gf-ink)]">
              {eventContent.organiserStrip.organiser}
            </span>
          </div>

          <span
            className="hidden sm:inline-block h-4 w-0.5 bg-[var(--gf-border-subtle)]"
            aria-hidden="true"
          />

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="border border-[#090C16] bg-[#4AEDD9] px-2 py-0.5 font-display-pixel text-[9px] text-[#090C16]">
              {eventContent.organiserStrip.hostLabel}
            </span>
            <span className="font-sans text-sm sm:text-base font-semibold text-[var(--gf-accent-cyan)]">
              {eventContent.organiserStrip.hostCampus}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
