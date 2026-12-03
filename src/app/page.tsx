import { GameWorldProvider } from "@/components/gamification/GameWorldContext";
import { GamificationHUD } from "@/components/gamification/GamificationHUD";
import { GlobalEffectsShell } from "@/components/gamification/GlobalEffectsShell";
import { WorldLoader } from "@/components/gamification/WorldLoader";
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
import { RewardsSection } from "@/components/sections/RewardsSection";
import { RulebookSection } from "@/components/sections/RulebookSection";
import { RunSection } from "@/components/sections/RunSection";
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
          className="sr-only focus:not-sr-only focus:fixed focus:top-12 focus:left-4 focus:z-[100] pixel-btn pixel-btn-gold px-4 py-2 text-sm"
        >
          {eventContent.gamification.hud.skipToContent}
        </a>

        <WorldLoader />
        <GamificationHUD />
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

          <RunSection />
          <BiomeDivider />

          <VenueSection />
          <BiomeDivider />

          <RulebookSection />
          <BiomeDivider />

          <MentorSection />

          {eventContent.rewards.showRewards && (
            <>
              <BiomeDivider />
              <RewardsSection />
            </>
          )}

          <BiomeDivider />
          <FaqSection />

          <BiomeDivider />
          <RespawnSection />

          {eventContent.partners.showPartners && (
            <>
              <BiomeDivider />
              <PartnersSection />
            </>
          )}
        </main>

        <FooterSection />
        <ClientOverlays />
      </GlobalEffectsShell>
    </GameWorldProvider>
  );
}
