import { GameWorldProvider } from "@/components/gamification/GameWorldContext";
import { GlobalEffectsShell } from "@/components/gamification/GlobalEffectsShell";
import { BiomeDivider } from "@/components/pixel/BiomeDivider";
import { ClientOverlays } from "@/components/sections/ClientOverlays";
import { FaqSection } from "@/components/sections/FaqSection";
import { FooterSection } from "@/components/sections/FooterSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { MentorSection } from "@/components/sections/MentorSection";
import { NavbarSection } from "@/components/sections/NavbarSection";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { QuestsSection } from "@/components/sections/QuestsSection";
import { RespawnSection } from "@/components/sections/RespawnSection";
import { SkillTreeSection } from "@/components/sections/SkillTreeSection";
import { VenueSection } from "@/components/sections/VenueSection";
import { WorldInfoSection } from "@/components/sections/WorldInfoSection";
import { eventContent } from "@/content/event";

export default function HomePage() {
  return (
    <GameWorldProvider>
      <GlobalEffectsShell>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-12 focus:left-4 focus:z-[100] focus:inline-flex focus:min-h-[44px] focus:items-center focus:justify-center focus:border-2 focus:border-[var(--gf-border-frame)] focus:bg-[var(--gf-gold)] focus:px-4 focus:py-2 focus:font-sub-pixel focus:text-sm focus:font-bold focus:uppercase focus:tracking-[0.03em] focus:text-[var(--gf-ink-dark)] focus:shadow-[inset_4px_4px_0_0_#fff078,inset_-4px_-4px_0_0_var(--gf-gold-dark),0_4px_0_0_#090c16]"
        >
          {eventContent.nav.skipToContent}
        </a>

        <NavbarSection />

        <main id="main-content" className="flex-1 w-full">
          <HeroSection />
          <BiomeDivider />

          <WorldInfoSection />
          <BiomeDivider />

          <QuestsSection />
          <BiomeDivider />

          <SkillTreeSection />
          <BiomeDivider />

          <VenueSection />
          <BiomeDivider />

          <MentorSection />
          <BiomeDivider />

          <FaqSection />
          <BiomeDivider />

          <RespawnSection />
          <BiomeDivider />

          <PartnersSection />
        </main>

        <FooterSection />
        <ClientOverlays />
      </GlobalEffectsShell>
    </GameWorldProvider>
  );
}
