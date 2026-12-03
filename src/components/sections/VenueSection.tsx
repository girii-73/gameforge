import { DiamondOreSpot } from "@/components/pixel/DiamondOreSpot";
import { PixelVenueIcon } from "@/components/pixel/PixelIcons";
import { ExpandableCopy } from "@/components/ui/ExpandableCopy";
import { eventContent } from "@/content/event";

export function VenueSection() {
  return (
    <section
      id="venue"
      className="relative bg-[var(--gf-bg)] px-4 py-14 sm:px-6 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#4AEDD9] px-3 py-1 font-display-pixel text-[10px] text-[#090C16] shadow-[3px_3px_0_#090C16]">
            {eventContent.venue.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-[clamp(1rem,4vw,1.5rem)] text-[var(--gf-ink)] leading-snug">
            {eventContent.venue.heading}
          </h2>
          <p className="mt-1 font-sub-pixel text-lg sm:text-xl font-bold text-[var(--gf-accent-grass)]">
            {eventContent.venue.institution}
          </p>
          <p className="mt-2 font-sub-pixel text-base text-[var(--gf-ink-muted)]">
            {eventContent.venue.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Campus Coordinate Card */}
          <div className="pixel-panel lg:col-span-5 flex flex-col justify-between p-5 sm:p-7 bg-[var(--gf-surface)]">
            <div>
              <p className="font-display-pixel text-[10px] text-[var(--gf-accent-gold)] uppercase">
                {eventContent.venue.arenaLabel}
              </p>
              <h3 className="mt-3 font-sub-pixel text-2xl font-bold text-[var(--gf-ink)]">
                {eventContent.venue.heading}
              </h3>
              <p className="text-base font-semibold text-[var(--gf-accent-cyan)]">
                {eventContent.venue.institution}
              </p>

              <p className="mt-4 text-base leading-relaxed text-[var(--gf-ink-muted)]">
                {eventContent.venue.address}
              </p>

              <div className="mt-5 space-y-2 border-t-2 border-[var(--gf-border-subtle)] pt-4 text-sm">
                {eventContent.quests.items.map((day) => (
                  <div key={day.id} className="flex flex-col gap-0.5">
                    <span className="font-sub-pixel font-bold text-[var(--gf-accent-gold)]">
                      {day.title}
                    </span>
                    <span className="text-[var(--gf-ink)]">{day.venue}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <a
                href={eventContent.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pixel-btn pixel-btn-diamond w-full px-4 py-3 text-sm"
              >
                {eventContent.venue.mapsLabel}
              </a>
            </div>
          </div>

          {/* 4 On-Site Logistics Slots: horizontal scroll-snap peek on mobile, 2x2 grid on sm+ */}
          <div className="lg:col-span-7 flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:pb-0">
            {eventContent.venue.logistics.map((item) => (
              <div
                key={item.title}
                className="pixel-slot flex w-[76vw] shrink-0 snap-start flex-col justify-between p-5 sm:w-auto"
              >
                <div className="flex items-center gap-3">
                  <div className="border-2 border-[var(--gf-border-frame)] bg-[var(--gf-surface-elevated)] p-2">
                    <PixelVenueIcon icon={item.icon} className="w-7 h-7" />
                  </div>
                  <h3 className="font-sub-pixel text-lg font-bold text-[var(--gf-ink)]">
                    {item.title}
                  </h3>
                </div>
                <div className="mt-3">
                  <ExpandableCopy
                    shortText={item.short}
                    longText={item.detail}
                    expandLabel={eventContent.worldInfo.expandLabel}
                    collapseLabel={eventContent.worldInfo.collapseLabel}
                    className="text-base leading-relaxed text-[var(--gf-ink-muted)]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hidden Diamond Ore #6 */}
      <DiamondOreSpot diamondId="venue" className="absolute right-3 bottom-3" />
    </section>
  );
}
