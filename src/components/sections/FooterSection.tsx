import { PixelGrassBlock } from "@/components/pixel/PixelIcons";
import { eventContent } from "@/content/event";

export function FooterSection() {
  return (
    <footer className="border-t-4 border-[#5DAE3B] bg-[#090C16] px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3">
              <PixelGrassBlock className="w-8 h-8" />
              <span className="font-display-pixel text-sm text-[#FCDB05]">
                {eventContent.brand.wordmark}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#B8C3DC]">
              {eventContent.brand.tagline}
            </p>
          </div>

          <div className="space-y-2 text-sm">
            <div>
              <p className="font-display-pixel text-[9px] text-[#4AEDD9]">
                {eventContent.footer.organiserLabel}
              </p>
              <p className="mt-1 text-[#F4F7FF]">{eventContent.footer.organiser}</p>
            </div>
            <div>
              <p className="font-display-pixel text-[9px] text-[#4AEDD9]">
                {eventContent.footer.venueLabel}
              </p>
              <p className="mt-1 text-[#F4F7FF]">{eventContent.footer.venue}</p>
            </div>
            <div>
              <p className="font-display-pixel text-[9px] text-[#4AEDD9]">
                {eventContent.footer.contactLabel}
              </p>
              <p className="mt-1 text-[#B8C3DC]">{eventContent.footer.email}</p>
            </div>
          </div>

          <div>
            <p className="font-display-pixel text-[9px] text-[#4AEDD9]">
              {eventContent.footer.linksHeading}
            </p>
            <ul className="mt-3 flex flex-col gap-2">
              {eventContent.footer.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sub-pixel text-sm font-semibold text-[#F4F7FF] hover:text-[#FCDB05] underline underline-offset-4 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t-2 border-[#1C243C] pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#B8C3DC]">
          <p>{eventContent.footer.disclaimer}</p>
          <p className="font-sub-pixel text-[#77D952]">{eventContent.brand.name}</p>
        </div>
      </div>
    </footer>
  );
}
