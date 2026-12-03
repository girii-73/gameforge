"use client";

import { useState } from "react";
import HoldButton from "@/components/HoldButton";
import { eventContent } from "@/content/event";
import { soundEngine } from "@/lib/sound";

export function RespawnSection() {
  const [launched, setLaunched] = useState(false);

  const handleComplete = () => {
    setLaunched(true);
    soundEngine.playAchievement();
    window.open(eventContent.respawn.registrationUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="respawn"
      className="relative bg-[#111626] px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-block border-2 border-[#090C16] bg-[#5DAE3B] px-3 py-1 font-display-pixel text-[10px] text-[#090C16] shadow-[3px_3px_0_#090C16]">
          {eventContent.respawn.badge}
        </span>

        <h2 className="mt-5 font-display-pixel text-xl sm:text-3xl text-[#F4F7FF] leading-relaxed">
          {eventContent.respawn.heading}
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-[#B8C3DC]">
          {eventContent.respawn.subheading}
        </p>

        <div className="mt-9 flex flex-col items-center gap-5">
          <div className="gf-voxel-scope">
            <HoldButton
              size="lg"
              radius={0}
              holdTime={1100}
              fillDirection="right"
              wave={false}
              backgroundColor="#1C243C"
              fillColor="#5DAE3B"
              textColor="#F4F7FF"
              fillTextColor="#090C16"
              doneLabel={eventContent.respawn.completedLabel}
              onHold={handleComplete}
              resetAfter={2500}
              className="border-2 border-[#090C16] font-sub-pixel text-base sm:text-lg font-bold uppercase tracking-wider shadow-[4px_4px_0_#090C16] px-8 py-4 cursor-pointer"
            >
              {launched ? eventContent.respawn.completedLabel : eventContent.respawn.holdLabel}
            </HoldButton>
          </div>

          <a
            href={eventContent.respawn.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-sub-pixel text-sm sm:text-base font-semibold text-[#4AEDD9] underline underline-offset-4 hover:text-[#FCDB05] transition-colors"
          >
            {eventContent.respawn.fallbackLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
