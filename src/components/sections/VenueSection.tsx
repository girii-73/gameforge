import { PixelVenueIcon } from "@/components/pixel/PixelIcons";
import { eventContent } from "@/content/event";

export function VenueSection() {
  return (
    <section
      id="venue"
      className="relative bg-[#0E1220] px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#4AEDD9] px-3 py-1 font-display-pixel text-[10px] text-[#090C16] shadow-[3px_3px_0_#090C16]">
            {eventContent.venue.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-lg sm:text-2xl text-[#F4F7FF] leading-relaxed">
            {eventContent.venue.heading}
          </h2>
          <p className="mt-1 font-sub-pixel text-lg sm:text-xl font-bold text-[#77D952]">
            {eventContent.venue.institution}
          </p>
          <p className="mt-2 font-sub-pixel text-base text-[#B8C3DC]">
            {eventContent.venue.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Campus Coordinate Card */}
          <div className="pixel-panel lg:col-span-5 flex flex-col justify-between p-6 sm:p-7 bg-[#151B2E]">
            <div>
              <p className="font-display-pixel text-[10px] text-[#FCDB05] uppercase">
                {eventContent.venue.arenaLabel}
              </p>
              <h3 className="mt-3 font-sub-pixel text-2xl font-bold text-[#F4F7FF]">
                {eventContent.venue.heading}
              </h3>
              <p className="text-sm font-semibold text-[#4AEDD9]">
                {eventContent.venue.institution}
              </p>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#B8C3DC]">
                {eventContent.venue.address}
              </p>

              <div className="mt-5 space-y-2 border-t-2 border-[#263152] pt-4 text-xs sm:text-sm">
                {eventContent.quests.items.map((day) => (
                  <div key={day.id} className="flex flex-col gap-0.5">
                    <span className="font-sub-pixel font-bold text-[#FCDB05]">
                      {day.title}
                    </span>
                    <span className="text-[#F4F7FF]">{day.venue}</span>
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

          {/* 4 On-Site Logistics Slots */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {eventContent.venue.logistics.map((item) => (
              <div
                key={item.title}
                className="pixel-slot flex flex-col justify-between p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="border-2 border-[#090C16] bg-[#1C243C] p-2">
                    <PixelVenueIcon icon={item.icon} className="w-7 h-7" />
                  </div>
                  <h3 className="font-sub-pixel text-lg font-bold text-[#F4F7FF]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#B8C3DC]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
