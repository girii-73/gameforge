import { DiamondOreSpot } from "@/components/pixel/DiamondOreSpot";
import { eventContent } from "@/content/event";

export function RunSection() {
  return (
    <section
      id="schedule"
      className="relative bg-[var(--gf-bg-alt)] px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#F97316] px-3 py-1 font-display-pixel text-[10px] text-[#090C16] shadow-[3px_3px_0_#090C16]">
            {eventContent.runTimeline.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-[clamp(1rem,4vw,1.5rem)] text-[var(--gf-ink)] leading-snug">
            {eventContent.runTimeline.heading}
          </h2>
          <p className="mt-2 font-sans text-base sm:text-lg text-[var(--gf-ink-muted)]">
            {eventContent.runTimeline.subheading}
          </p>
        </div>

        {/* Single Schedule Teaser Card */}
        <div className="pixel-panel mx-auto max-w-2xl bg-[var(--gf-surface)] p-6 sm:p-8 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#1C243C] px-3 py-1 font-display-pixel text-[9px] text-[#FCDB05]">
            {eventContent.runTimeline.teaserBadge}
          </span>
          <h3 className="mt-4 font-sans text-xl sm:text-2xl font-bold text-[var(--gf-ink)]">
            {eventContent.runTimeline.teaserHeading}
          </h3>
          <p className="mx-auto mt-2 max-w-xl font-sans text-sm sm:text-base leading-relaxed text-[var(--gf-ink-muted)]">
            {eventContent.runTimeline.teaserBody}
          </p>
        </div>
      </div>

      {/* Hidden Diamond Ore #5 */}
      <DiamondOreSpot diamondId="schedule" className="absolute right-3 bottom-3" />
    </section>
  );
}
