"use client";

import AnimatedContent from "@/components/AnimatedContent";
import PixelTransition from "@/components/PixelTransition";
import { eventContent } from "@/content/event";

export function QuestsSection() {
  return (
    <section
      id="quests"
      className="relative bg-[#111626] px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <span className="inline-block border-2 border-[#090C16] bg-[#5DAE3B] px-3 py-1 font-display-pixel text-[10px] text-[#090C16] shadow-[3px_3px_0_#090C16]">
            {eventContent.quests.badge}
          </span>
          <h2 className="mt-4 font-display-pixel text-lg sm:text-2xl text-[#F4F7FF] leading-relaxed">
            {eventContent.quests.heading}
          </h2>
          <p className="mt-2 font-sub-pixel text-base sm:text-lg text-[#B8C3DC]">
            {eventContent.quests.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {eventContent.quests.items.map((quest, index) => {
            const accentHex = quest.accent === "grass" ? "#5DAE3B" : "#4AEDD9";
            const badgeBg =
              quest.accent === "grass"
                ? "bg-[#5DAE3B] text-[#090C16]"
                : "bg-[#4AEDD9] text-[#090C16]";

            const frontCard = (
              <div className="pixel-panel flex h-full w-full flex-col justify-between p-6 sm:p-7 bg-[#151B2E]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-2.5 py-1 font-display-pixel text-[10px] border border-[#090C16] ${badgeBg}`}>
                      {quest.questTag}
                    </span>
                    <span className="font-sub-pixel text-xs font-bold uppercase tracking-wider text-[#FCDB05]">
                      {quest.tapHint}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display-pixel text-xl sm:text-2xl text-[#F4F7FF]">
                    {quest.title}
                  </h3>
                  <p className="mt-2 font-sub-pixel text-lg font-bold text-[#4AEDD9]">
                    {quest.subtitle}
                  </p>
                </div>

                <dl className="mt-6 space-y-2 border-t-2 border-[#263152] pt-4 text-sm">
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="font-sub-pixel font-bold text-[#B8C3DC]">
                      {eventContent.quests.labels.date}
                    </dt>
                    <dd className="text-[#F4F7FF] text-right">{quest.date}</dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="font-sub-pixel font-bold text-[#B8C3DC]">
                      {eventContent.quests.labels.time}
                    </dt>
                    <dd className="text-[#F4F7FF] text-right">{quest.time}</dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt className="font-sub-pixel font-bold text-[#B8C3DC]">
                      {eventContent.quests.labels.venue}
                    </dt>
                    <dd className="text-[#77D952] font-medium text-right">{quest.venue}</dd>
                  </div>
                </dl>
              </div>
            );

            const backCard = (
              <div className="pixel-panel flex h-full w-full flex-col justify-between p-6 sm:p-7 bg-[#1C243C]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-2.5 py-1 font-display-pixel text-[10px] border border-[#090C16] ${badgeBg}`}>
                      {quest.title}
                    </span>
                    <span className="font-sub-pixel text-xs font-bold text-[#FCDB05]">
                      {eventContent.quests.labels.briefing}
                    </span>
                  </div>

                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F4F7FF]">
                    {quest.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {quest.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#B8C3DC]">
                        <span
                          className="mt-1.5 h-2 w-2 shrink-0"
                          style={{ backgroundColor: accentHex }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 border-t-2 border-[#2A3454] pt-3 text-xs font-sub-pixel text-[#77D952]">
                  {quest.date} · {quest.time} · {quest.venue}
                </div>
              </div>
            );

            return (
              <AnimatedContent
                key={quest.id}
                distance={48}
                delay={index * 0.12}
                duration={0.65}
              >
                <div className="gf-voxel-scope">
                  <PixelTransition
                    firstContent={frontCard}
                    secondContent={backCard}
                    gridSize={10}
                    pixelColor={accentHex}
                    pattern="dither"
                    pixelShape="square"
                    trigger="hover"
                    aspectRatio="0%"
                    className="w-full h-[500px] sm:h-[430px] !rounded-none cursor-pointer"
                  />
                </div>
              </AnimatedContent>
            );
          })}
        </div>
      </div>
    </section>
  );
}
