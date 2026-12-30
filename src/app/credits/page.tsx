import Link from "next/link";
import { PixelGrassBlock } from "@/components/pixel/PixelIcons";
import { eventContent } from "@/content/event";

export default function CreditsPage() {
  if (!eventContent.easterEggs.enableCredits) {
    return null;
  }

  return (
    <main className="flex min-h-[100svh] w-full flex-col items-center justify-center bg-[#090C16] px-4 py-16 text-[#F4F7FF]">
      <div className="pixel-panel w-full max-w-2xl p-6 sm:p-10 bg-[#151B2E]">
        <div className="flex items-center justify-between gap-3 border-b-2 border-[#263152] pb-4">
          <div className="flex items-center gap-3">
            <PixelGrassBlock className="w-8 h-8" />
            <span className="font-display-pixel text-xs text-[#4AEDD9]">
              {eventContent.easterEggs.credits.badge}
            </span>
          </div>
        </div>

        <div className="mt-6 space-y-8 text-center">
          <div>
            <h1 className="font-display-pixel text-[clamp(1.1rem,4vw,1.75rem)] leading-relaxed text-[#FCDB05]">
              {eventContent.easterEggs.credits.heading}
            </h1>
            <p className="mt-2 font-sans text-base sm:text-lg text-[#B8C3DC]">
              {eventContent.easterEggs.credits.subtitle}
            </p>
          </div>

          <div className="space-y-6">
            {eventContent.easterEggs.credits.sections.map((sec) => (
              <div key={sec.role} className="pixel-slot p-5">
                <p className="font-display-pixel text-[10px] text-[#4AEDD9] uppercase">
                  {sec.role}
                </p>
                <ul className="mt-3 space-y-1.5 text-base font-medium text-[#F4F7FF]">
                  {sec.entries.map((entry) => (
                    <li key={entry}>{entry}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Link href="/" className="pixel-btn pixel-btn-grass px-6 py-3 text-sm">
            {eventContent.easterEggs.credits.backHome}
          </Link>
        </div>
      </div>
    </main>
  );
}
