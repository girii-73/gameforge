import dynamic from "next/dynamic";
import { GameWorldProvider } from "@/components/gamification/GameWorldContext";
import { GamificationHUD } from "@/components/gamification/GamificationHUD";
import { GlobalEffectsShell } from "@/components/gamification/GlobalEffectsShell";
import { WorldLoader } from "@/components/gamification/WorldLoader";
import { BiomeDivider } from "@/components/pixel/BiomeDivider";
import { ClientOverlays } from "@/components/sections/ClientOverlays";
import { HeroSection } from "@/components/sections/HeroSection";
import { NavbarSection } from "@/components/sections/NavbarSection";
import { eventContent } from "@/content/event";

const WorldInfoSection = dynamic(() =>
  import("@/components/sections/WorldInfoSection").then((m) => m.WorldInfoSection)
);
const QuestsSection = dynamic(() =>
  import("@/components/sections/QuestsSection").then((m) => m.QuestsSection)
);
const SkillTreeSection = dynamic(() =>
  import("@/components/sections/SkillTreeSection").then((m) => m.SkillTreeSection)
);
const RunSection = dynamic(() =>
  import("@/components/sections/RunSection").then((m) => m.RunSection)
);
const VenueSection = dynamic(() =>
  import("@/components/sections/VenueSection").then((m) => m.VenueSection)
);
const RulebookSection = dynamic(() =>
  import("@/components/sections/RulebookSection").then((m) => m.RulebookSection)
);
const MentorSection = dynamic(() =>
  import("@/components/sections/MentorSection").then((m) => m.MentorSection)
);
const RewardsSection = dynamic(() =>
  import("@/components/sections/RewardsSection").then((m) => m.RewardsSection)
);
const FaqSection = dynamic(() =>
  import("@/components/sections/FaqSection").then((m) => m.FaqSection)
);
const RespawnSection = dynamic(() =>
  import("@/components/sections/RespawnSection").then((m) => m.RespawnSection)
);
const PartnersSection = dynamic(() =>
  import("@/components/sections/PartnersSection").then((m) => m.PartnersSection)
);
const FooterSection = dynamic(() =>
  import("@/components/sections/FooterSection").then((m) => m.FooterSection)
);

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
