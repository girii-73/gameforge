export interface NavItem {
  label: string;
  href: string;
}

export interface StatTile {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
  isInfinity?: boolean;
}

export interface QuestItem {
  id: string;
  questTag: string;
  title: string;
  subtitle: string;
  date: string;
  time: string;
  venue: string;
  summary: string;
  highlights: string[];
  tapHint: string;
  accent: "grass" | "diamond";
}

export interface SkillNode {
  id: string;
  title: string;
  xpBadge: string;
  short: string;
  blurb: string;
  tags: string[];
  icon: "pickaxe" | "anvil" | "redstone" | "compass";
  accentColor: string;
}

export interface RunStage {
  step: string;
  time: string;
  title: string;
  short: string;
  summary: string;
  badge: string;
}

export interface VenueLogistic {
  title: string;
  short: string;
  detail: string;
  icon: "ticket" | "laptop" | "bolt" | "apple";
}

export interface RuleChapter {
  id: string;
  title: string;
  subtitle: string;
  rules: string[];
}

export interface RewardChest {
  tier: string;
  title: string;
  reward: string;
  note: string;
  accent: "gold" | "diamond" | "grass";
}

export interface FaqItem {
  slot: string;
  question: string;
  answer: string;
}

export interface PartnerItem {
  name: string;
  role: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

/**
 * SINGLE SOURCE OF TRUTH FOR GAMEFORGE CONTENT
 * ---------------------------------------------------------------------------
 * Confirmed facts:
 * - Name: GameForge (in-person, 2 days, Steve Jobs Hall, Sri Sairam Engineering College)
 * - Day 1 "Learn": resource person explains game dev, Blender (3D modelling), Unreal Engine systems
 * - Day 2 "Build": 6-hour on-site Sprintathon building a game based on Day 1
 *
 * Everything marked with [PLACEHOLDER: ...] below should be replaced before launch.
 */
export const eventContent = {
  meta: {
    title: "GameForge — 2-Day In-Person Game Dev & Sprintathon",
    description:
      "GameForge is an in-person 2-day game development event at Steve Jobs Hall, Sri Sairam Engineering College. Day 1: Learn Blender & Unreal Engine systems. Day 2: 6-hour on-site Sprintathon.",
    siteUrl: "https://gameforge-ssit.vercel.app",
    keywords: [
      "GameForge",
      "Game Development",
      "Blender",
      "Unreal Engine",
      "Sprintathon",
      "Sri Sairam Engineering College",
      "Steve Jobs Hall",
    ],
  },

  brand: {
    name: "GameForge",
    wordmark: "GAMEFORGE",
    tagline: "Learn game dev, Blender & Unreal. Build a game in 6 hours.",
    disclaimer: "Minecraft-inspired. Not affiliated with Mojang or Microsoft.",
  },

  loader: {
    text: "Generating world...",
    subtext: "Loading Steve Jobs Hall chunk",
    chunkLabel: "CHUNK: STEVE JOBS HALL",
  },

  notFound: {
    code: "404 · VOID BIOME",
    heading: "You fell into the void. Respawn?",
    subtext: "This world chunk does not exist or was never forged.",
    ctaLabel: "Respawn at Home",
  },

  easterEggs: {
    enabled: true,
    enableMining: true,
    enableDiamonds: true,
    enableConsole: true,
    enableDayNight: true,
    enableIdleMob: true,
    enableCredits: true,
    // [PLACEHOLDER: Replace with your real secret reward / clue / perk message for participants who find all 7 diamonds]
    reward:
      "[PLACEHOLDER: Secret Treasure Room unlocked! Show this screen at the GameForge check-in desk at Steve Jobs Hall for a surprise bonus perk.]",
    seed: "GAMEFORGE-STEVE-JOBS-HALL-2027",
    footerHint: "Psst... try pressing /",
    consoleTitle: "World Command Chat",
    consolePlaceholder: "Type a command (try /help, Tab to autocomplete)...",
    dayLabel: "DAY",
    nightLabel: "NIGHT",
    loaderTips: [
      "Tip: Save your Blender file. Then save it again.",
      "Tip: Apply scale (Ctrl+A) in Blender before exporting to Unreal.",
      "Tip: A finished 6-hour game loop beats an unfinished open world.",
      "Tip: Test player collisions early before the Day 2 freeze bell.",
      "Tip: Keep one teammate dedicated to playtesting during Hour 5.",
      "Tip: Press / on desktop or tap / in the footer for a secret console.",
    ],
    mobNames: ["forge-golem", "voxel-slime", "spark-beetle"],
    treasureModal: {
      badge: "TREASURE ROOM UNLOCKED",
      heading: "7 / 7 Hidden Diamonds Found!",
      creditsButton: "Open End Credits",
      closeButton: "Return to World",
    },
    credits: {
      badge: "END CREDITS",
      heading: "GameForge End Credits",
      subtitle: "Built for Steve Jobs Hall, Sri Sairam Engineering College",
      lockedHeading: "Treasure Room Required",
      lockedBody:
        "Find all 7 hidden diamond ore blocks across the GameForge world to unlock the scrolling credits sequence.",
      backHome: "Back to GameForge",
      sections: [
        {
          role: "Event Organiser",
          entries: ["[PLACEHOLDER: Organiser Name / Chapter / Club]"],
        },
        {
          role: "On-Campus Venue",
          entries: ["Steve Jobs Hall", "Sri Sairam Engineering College"],
        },
        {
          role: "Day 1 Resource Person",
          entries: ["[PLACEHOLDER: Speaker / Resource Person Name]"],
        },
        {
          role: "Allied Guilds & Partners",
          entries: [
            "[PLACEHOLDER: Organising Club / Chapter]",
            "[PLACEHOLDER: Department / Society]",
            "[PLACEHOLDER: Community / Sponsor]",
          ],
        },
      ],
    },
  },

  nav: {
    items: [
      { label: "Home", href: "#hero" },
      { label: "Quests", href: "#quests" },
      { label: "Skill Tree", href: "#skill-tree" },
      { label: "Run", href: "#run" },
      { label: "Venue", href: "#venue" },
      { label: "Mentor", href: "#mentor" },
      { label: "FAQ", href: "#faq" },
    ] satisfies NavItem[],
    cta: {
      label: "Register",
      // [PLACEHOLDER: Replace with your actual registration portal / Google Form URL]
      href: "https://example.com/PLACEHOLDER-gameforge-register",
    },
  },

  hero: {
    wordmark: "GAMEFORGE",
    typingLines: [
      "Learn Blender.",
      "Master Unreal systems.",
      "Ship a game in 6 hours.",
    ],
    chips: ["On Campus", "2 Days", "1 Game"],
    locationLine: "Steve Jobs Hall, Sri Sairam Engineering College",
    splashTexts: [
      "Now with 100% fewer null pointers!",
      "Don't forget to apply scale!",
      "Ctrl+S is your strongest power-up!",
      "Blueprints > spaghetti (mostly)",
      "6 hours, 1 playable build!",
      "Default cube sacrificed!",
    ],
    countdown: {
      label: "Countdown to Day 1 Spawn (IST)",
      timezone: "Asia/Kolkata",
      // [PLACEHOLDER: Update to the real Day 1 start date & time with +05:30 offset.
      // Set isPlaceholder: true or enter a placeholder string to hide the countdown.]
      isPlaceholder: false,
      targetIso: "2027-02-14T09:00:00+05:30",
      units: {
        days: "DAYS",
        hours: "HRS",
        minutes: "MIN",
        seconds: "SEC",
      },
      liveLabel: "Day 1 is live at Steve Jobs Hall!",
    },
    primaryCta: {
      label: "Register",
      // [PLACEHOLDER: Replace with your actual registration URL]
      href: "https://example.com/PLACEHOLDER-gameforge-register",
    },
    secondaryCta: {
      label: "View the quests",
      href: "#quests",
    },
  },

  worldInfo: {
    badge: "WORLD INFO",
    heading: "Enter the Forge. Build on Site.",
    shortParagraph:
      "Two days in person at Steve Jobs Hall, Sri Sairam Engineering College. Day 1: learn Blender 3D and Unreal systems. Day 2: build a game on site in 6 hours.",
    paragraph:
      "GameForge is a two-day, in-person game development event hosted at Steve Jobs Hall, Sri Sairam Engineering College. Day 1 walks you through how games come together using Blender for 3D modelling and Unreal Engine for interactive systems. Day 2 turns the hall into a 6-hour Sprintathon where participants build a playable game on site using everything learned on Day 1.",
    expandLabel: "Read full brief",
    collapseLabel: "Show less",
    stats: [
      {
        value: 2,
        suffix: "",
        label: "Days",
        sublabel: "In-person on campus",
      },
      {
        value: 6,
        suffix: " Hours",
        label: "Sprintathon",
        sublabel: "Day 2 live build clock",
      },
      {
        value: 1,
        suffix: "",
        label: "Game",
        sublabel: "Playable build shipped",
      },
      {
        value: 0,
        suffix: "∞",
        label: "Ideas",
        sublabel: "Infinite possibilities",
        isInfinity: true,
      },
    ] satisfies StatTile[],
  },

  quests: {
    badge: "TWO QUESTS",
    heading: "Day 1 Learn. Day 2 Build.",
    subheading:
      "Hover or tap a quest card to dissolve into the full mission briefing.",
    labels: {
      date: "DATE",
      time: "TIME",
      venue: "VENUE",
      briefing: "BRIEFING",
      tapToFlip: "Tap to flip",
      flipBack: "Tap to return",
    },
    items: [
      {
        id: "day-1",
        questTag: "QUEST 01 · LEARN",
        title: 'Day 1: "Learn"',
        subtitle: "Game Dev, Blender & Unreal Engine Systems",
        date: "[PLACEHOLDER: Day 1 Date, e.g., Feb 14, 2027]",
        time: "[PLACEHOLDER: 09:00 AM – 04:00 PM IST]",
        // Stored per day so Day 1 and Day 2 venues can be updated independently
        venue: "Steve Jobs Hall, Sri Sairam Engineering College",
        summary:
          "A resource person breaks down game development from scratch, focusing on 3D modelling in Blender and building gameplay systems in Unreal Engine.",
        highlights: [
          "Game development foundations & rapid scoping",
          "Blender 3D modelling workflow & asset export",
          "Unreal Engine systems, Blueprints & scene setup",
          "Preparing your toolkit for Day 2 Sprintathon",
        ],
        tapHint: "Hover or tap to inspect quest",
        accent: "grass",
      },
      {
        id: "day-2",
        questTag: "QUEST 02 · BUILD",
        title: 'Day 2: "Build"',
        subtitle: "6-Hour On-Site Game Sprintathon",
        date: "[PLACEHOLDER: Day 2 Date, e.g., Feb 15, 2027]",
        time: "[PLACEHOLDER: 09:00 AM – 04:30 PM IST (6h Sprint)]",
        // Stored per day so Day 1 and Day 2 venues can be updated independently
        venue: "Steve Jobs Hall, Sri Sairam Engineering College",
        summary:
          "Apply Day 1 lessons on site at Steve Jobs Hall. Build, test, and submit an original playable game inside a focused 6-hour Sprintathon.",
        highlights: [
          "On-site kickoff, rules recap & theme brief",
          "6 continuous hours of crafting & playtesting",
          "In-hall mentor guidance when you hit blockers",
          "Build freeze, submission & on-stage showcase",
        ],
        tapHint: "Hover or tap to inspect quest",
        accent: "diamond",
      },
    ] satisfies QuestItem[],
  },

  skillTree: {
    badge: "SKILL TREE",
    heading: "Day 1 Curriculum",
    subheading:
      "Four core skill nodes covered before the 6-hour Sprintathon begins.",
    tiles: [
      {
        id: "fundamentals",
        title: "Game Dev Fundamentals",
        xpBadge: "NODE 01 · CORE",
        short:
          "[PLACEHOLDER: Core game loops, player feedback, and scoping a 6-hour game.]",
        blurb:
          "[PLACEHOLDER: How core game loops, player feedback, level pacing, and scope control help you ship a complete playable build in 6 hours.]",
        tags: ["Game Loop", "Rapid Scope", "Playtesting"],
        icon: "pickaxe",
        accentColor: "#5DAE3B",
      },
      {
        id: "blender",
        title: "Blender (3D Modelling)",
        xpBadge: "NODE 02 · 3D ART",
        short:
          "[PLACEHOLDER: Low-poly modelling, materials, and clean mesh exports for Unreal.]",
        blurb:
          "[PLACEHOLDER: Low-poly modelling, transforms, basic materials, clean pivots, and exporting game-ready 3D meshes into Unreal Engine.]",
        tags: ["3D Meshes", "Materials", "Asset Export"],
        icon: "anvil",
        accentColor: "#F97316",
      },
      {
        id: "unreal",
        title: "Unreal Engine Systems",
        xpBadge: "NODE 03 · ENGINE",
        short:
          "[PLACEHOLDER: Collisions, Blueprint logic, lighting, and packaging a playable build.]",
        blurb:
          "[PLACEHOLDER: Importing assets, level assembly, collisions, Blueprint gameplay logic, lighting, and packaging a playable game.]",
        tags: ["Blueprints", "Collisions", "Level Systems"],
        icon: "redstone",
        accentColor: "#4AEDD9",
      },
      {
        id: "day2-flow",
        title: "How Day 2 Works",
        xpBadge: "NODE 04 · SPRINT",
        short:
          "[PLACEHOLDER: Kickoff brief, team checkpoints, submission desk, and stage demo.]",
        blurb:
          "[PLACEHOLDER: Sprintathon kickoff format, team checkpoints, packaging checklist, submission desk rules, and on-stage demo flow.]",
        tags: ["6-Hour Clock", "Submission", "Stage Demo"],
        icon: "compass",
        accentColor: "#FCDB05",
      },
    ] satisfies SkillNode[],
  },

  runTimeline: {
    badge: "THE 6-HOUR RUN",
    heading: "Day 2 Sprintathon Flow",
    subheading:
      "Scroll through the four phases of Day 2 as your 6-slot hotbar charges up.",
    hotbarLabel: "SPRINT HOTBAR",
    hotbarStatusSuffix: "6 HRS CHARGED",
    stages: [
      {
        step: "01",
        time: "[PLACEHOLDER: Hour 0:00 · Morning]",
        title: "Kickoff & Brief",
        short: "[PLACEHOLDER: Hall check-in, theme reveal, and squad setup.]",
        summary:
          "[PLACEHOLDER: On-site check-in at Steve Jobs Hall, Sprintathon brief & constraints reveal, team confirmation, and workspace setup.]",
        badge: "PHASE 1",
      },
      {
        step: "02",
        time: "[PLACEHOLDER: Hours 0:30 – 5:30]",
        title: "Build Phase",
        short: "[PLACEHOLDER: 5+ hours crafting in Blender & Unreal with mentor help.]",
        summary:
          "[PLACEHOLDER: 5+ hours of live modelling in Blender and wiring gameplay systems in Unreal Engine with on-floor mentor guidance.]",
        badge: "PHASE 2",
      },
      {
        step: "03",
        time: "[PLACEHOLDER: Hours 5:30 – 6:00]",
        title: "Submission",
        short: "[PLACEHOLDER: Playtest, package build, and hand in before freeze.]",
        summary:
          "[PLACEHOLDER: Final bug sweep, packaging your playable build, and submitting your entry before the 6-hour timer locks.]",
        badge: "PHASE 3",
      },
      {
        step: "04",
        time: "[PLACEHOLDER: Post-Submission]",
        title: "On-Stage Showcase & Judging",
        short: "[PLACEHOLDER: Live on-stage demos at Steve Jobs Hall for judges.]",
        summary:
          "[PLACEHOLDER: Live on-stage demos at Steve Jobs Hall where teams present their playable games to judges and fellow participants.]",
        badge: "PHASE 4",
      },
    ] satisfies RunStage[],
  },

  venue: {
    badge: "OVERWORLD VENUE",
    arenaLabel: "ON-CAMPUS ARENA",
    heading: "Steve Jobs Hall",
    institution: "Sri Sairam Engineering College",
    subheading:
      "GameForge runs strictly in person on campus. Review reporting details before arriving.",
    address:
      "[PLACEHOLDER: Sai Leo Nagar, West Tambaram, Chennai, Tamil Nadu 600044 — Exact Block & Hall Entry Instructions]",
    // [PLACEHOLDER: Replace with exact Steve Jobs Hall Google Maps pin URL]
    mapsUrl: "https://maps.google.com/?q=Sri+Sairam+Engineering+College",
    mapsLabel: "Open Campus Map [Placeholder]",
    dayVenuesNote:
      "Per-day hall assignments are stored independently in event.ts for Day 1 and Day 2.",
    logistics: [
      {
        title: "On-Site Check-In",
        short: "[PLACEHOLDER: 08:30 AM IST. Carry college ID & pass.]",
        detail:
          "[PLACEHOLDER: Reporting time 08:30 AM IST. Bring valid student ID and registration confirmation.]",
        icon: "ticket",
      },
      {
        title: "Laptops & Software",
        short: "[PLACEHOLDER: Laptop with Blender & Unreal pre-installed.]",
        detail:
          "[PLACEHOLDER: Bring your laptop with Blender & Unreal Engine installed (or verify hall workstation rules).]",
        icon: "laptop",
      },
      {
        title: "Power & Campus Wi-Fi",
        short: "[PLACEHOLDER: Power sockets & campus Wi-Fi at the hall desk.]",
        detail:
          "[PLACEHOLDER: Power sockets and on-campus Wi-Fi access credentials shared at the hall desk.]",
        icon: "bolt",
      },
      {
        title: "Meals & Breaks",
        short: "[PLACEHOLDER: Refreshments & water stations on site.]",
        detail:
          "[PLACEHOLDER: Refreshments / lunch arrangement and hydration points inside the campus.]",
        icon: "apple",
      },
    ] satisfies VenueLogistic[],
  },

  rulebook: {
    badge: "RULEBOOK",
    heading: "Sprintathon Rules",
    subheading:
      "Read each chapter carefully before stepping onto the Day 2 floor.",
    backButton: "Prev Chapter",
    nextButton: "Next Chapter",
    completeButton: "All Rules Checked",
    completedHeading: "RULEBOOK COMPLETE",
    completedBody:
      "You have reviewed all four chapters: Team, Build, Submit, and Judging.",
    steps: [
      {
        id: "team",
        title: "Team",
        subtitle: "Squad formation & check-in",
        rules: [
          "[PLACEHOLDER: Team size rule — e.g., Solo or teams of 2–4 participants.]",
          "[PLACEHOLDER: All team members must check in on site at Steve Jobs Hall.]",
          "[PLACEHOLDER: Cross-year / cross-department team policy & ID verification.]",
        ],
      },
      {
        id: "build",
        title: "Build",
        subtitle: "On-site crafting rules",
        rules: [
          "[PLACEHOLDER: Core game build must be created on site during the 6-hour Day 2 Sprintathon.]",
          "[PLACEHOLDER: Apply Day 1 workflows — Blender 3D assets and Unreal Engine gameplay systems.]",
          "[PLACEHOLDER: Policy on external free assets, plugins, and AI-assisted code/art disclosure.]",
        ],
      },
      {
        id: "submit",
        title: "Submit",
        subtitle: "Packaging & hand-in",
        rules: [
          "[PLACEHOLDER: Package a playable Windows/executable build or editor-playable project folder.]",
          "[PLACEHOLDER: Submit before the 6-hour freeze via the on-site submission desk.]",
          "[PLACEHOLDER: Include team name, game title, controls, and quick setup notes.]",
        ],
      },
      {
        id: "judging",
        title: "Judging",
        subtitle: "On-stage showcase & criteria",
        rules: [
          "[PLACEHOLDER: Live on-stage demo slot (e.g., 3–5 minutes per team) at Steve Jobs Hall.]",
          "[PLACEHOLDER: Scoring weights — Gameplay Feel, 3D Modelling Craft, Systems Architecture, Theme Fit.]",
          "[PLACEHOLDER: Judges' decisions are final; unfinished prototypes still eligible for showcase feedback.]",
        ],
      },
    ] satisfies RuleChapter[],
  },

  mentor: {
    badge: "RESOURCE PERSON",
    heading: "Meet the Mentor",
    subheading:
      "Leading Day 1 hands-on training in game development, Blender, and Unreal Engine.",
    name: "[PLACEHOLDER: Speaker / Resource Person Name]",
    role: "[PLACEHOLDER: Game Developer & 3D / Unreal Educator]",
    affiliation: "[PLACEHOLDER: Studio / Organisation / Title]",
    shortBio:
      "[PLACEHOLDER: Day 1 resource person guiding Blender 3D workflows and Unreal Engine gameplay systems.]",
    bio: "[PLACEHOLDER: Add a concise bio covering the resource person's game development projects, Blender 3D asset expertise, Unreal Engine systems experience, and mentorship background.]",
    // [PLACEHOLDER: Drop a portrait file at /public/images/mentor.jpg and set "/images/mentor.jpg" here]
    photoUrl: "",
    photoPlaceholderBadge: "PHOTO SLOT [PLACEHOLDER]",
    photoAlt: "Portrait placeholder for GameForge Day 1 resource person",
    topics: ["Game Dev", "Blender 3D", "Unreal Systems"],
  },

  rewards: {
    // Toggle to false to hide the Rewards section cleanly
    showRewards: true,
    badge: "LOOT CHESTS",
    heading: "Prizes & Rewards",
    subheading:
      "Three chests unlocked at the end of the Day 2 on-stage showcase.",
    chests: [
      {
        tier: "GOLD CHEST · 1ST PLACE",
        title: "[PLACEHOLDER: 1st Place Reward]",
        reward: "[PLACEHOLDER: Prize Pool / Trophy / Hardware & Certificates]",
        note: "[PLACEHOLDER: Awarded to the highest-scoring playable game]",
        accent: "gold",
      },
      {
        tier: "DIAMOND CHEST · 2ND PLACE",
        title: "[PLACEHOLDER: 2nd Place Reward]",
        reward: "[PLACEHOLDER: Runner-Up Prize / Swag Kit & Certificates]",
        note: "[PLACEHOLDER: Awarded for strong mechanics & polish]",
        accent: "diamond",
      },
      {
        tier: "EMERALD CHEST · SPECIAL",
        title: "[PLACEHOLDER: Special Craft Award]",
        reward: "[PLACEHOLDER: Best Blender 3D / Unreal System Mention]",
        note: "[PLACEHOLDER: Plus participation certificates for attendees]",
        accent: "grass",
      },
    ] satisfies RewardChest[],
  },

  faq: {
    badge: "INVENTORY",
    heading: "FAQ",
    subheading:
      "Select an inventory slot to inspect details on venue, gear, and rules.",
    items: [
      {
        slot: "01",
        question: "Where is GameForge held, and is it in person?",
        answer:
          "Yes — GameForge is strictly an in-person, two-day event held at Steve Jobs Hall, Sri Sairam Engineering College. [PLACEHOLDER: Add gate entry & campus directions].",
      },
      {
        slot: "02",
        question: "What software and hardware requirements should I bring?",
        answer:
          "[PLACEHOLDER: Participants should bring a laptop capable of running Blender and Unreal Engine (recommended: dedicated GPU, 16 GB RAM, 30+ GB free disk space) with both installed prior to Day 1, plus a mouse and charger.]",
      },
      {
        slot: "03",
        question: "What is the allowed team size for Day 2?",
        answer:
          "[PLACEHOLDER: Specify solo vs. team size limits (e.g., 1–4 members per squad) and how teams register before the Day 2 Sprintathon kickoff.]",
      },
      {
        slot: "04",
        question: "Do I need prior experience in Blender or Unreal Engine?",
        answer:
          "[PLACEHOLDER: No prior shipped games required! Day 1 is dedicated to teaching game development basics, Blender 3D modelling, and Unreal Engine systems so you are ready for Day 2.]",
      },
      {
        slot: "05",
        question: "Will participants receive certificates or OD/attendance?",
        answer:
          "[PLACEHOLDER: Specify participation certificate eligibility, winner certificates, and any college OD/attendance policy for Sri Sairam Engineering College students.]",
      },
      {
        slot: "06",
        question: "Are power outlets, Wi-Fi, and refreshments provided?",
        answer:
          "[PLACEHOLDER: Confirm power extension setups, campus Wi-Fi access at Steve Jobs Hall, and meal/snack provisions across both days.]",
      },
    ] satisfies FaqItem[],
  },

  respawn: {
    badge: "RESPAWN POINT",
    heading: "Ready to Forge Your Game?",
    subheading:
      "Claim your in-person seat at Steve Jobs Hall, Sri Sairam Engineering College. Hold the block to open registration.",
    holdLabel: "Hold to join the world",
    holdingLabel: "Charging spawn...",
    completedLabel: "Pass forged! Opening link...",
    fallbackLabel: "Open registration link directly",
    // [PLACEHOLDER: Replace with your official registration form URL]
    registrationUrl: "https://example.com/PLACEHOLDER-gameforge-register",
  },

  partners: {
    // Toggle to false to hide the Partners section cleanly
    showPartners: true,
    badge: "ALLIED GUILDS",
    heading: "Organisers & Partners",
    items: [
      { name: "[PLACEHOLDER: Organising Club / Chapter]", role: "Organiser" },
      { name: "Sri Sairam Engineering College", role: "Host Campus" },
      { name: "[PLACEHOLDER: Department / Society]", role: "Partner" },
      { name: "[PLACEHOLDER: Community / Sponsor]", role: "Supporter" },
    ] satisfies PartnerItem[],
  },

  footer: {
    organiserLabel: "ORGANISER",
    organiser: "[PLACEHOLDER: Organiser Name / Chapter / Club]",
    venueLabel: "VENUE",
    venue: "Steve Jobs Hall, Sri Sairam Engineering College",
    contactLabel: "CONTACT",
    email: "[PLACEHOLDER: gameforge@example.edu]",
    linksHeading: "COMMUNITY & LINKS",
    links: [
      {
        label: "Registration [Placeholder]",
        href: "https://example.com/PLACEHOLDER-gameforge-register",
      },
      {
        label: "Discord / Community [Placeholder]",
        href: "https://discord.gg/PLACEHOLDER",
      },
      {
        label: "Instagram [Placeholder]",
        href: "https://instagram.com/PLACEHOLDER",
      },
      {
        label: "LinkedIn [Placeholder]",
        href: "https://linkedin.com/PLACEHOLDER",
      },
    ] satisfies SocialLink[],
    disclaimer: "Minecraft-inspired. Not affiliated with Mojang or Microsoft.",
  },

  gamification: {
    soundDefaultMuted: true,
    hud: {
      levelPrefix: "LVL",
      xpSuffix: "XP",
      sfxOn: "SFX: ON",
      sfxOff: "SFX: OFF",
      achievementHeading: "Achievement unlocked!",
      skipToContent: "Skip to main content",
    },
    achievements: {
      hero: "Spawned in the Overworld",
      "world-info": "Surveyed the World Info",
      quests: "Accepted the Two Quests",
      "skill-tree": "Reached the Skill Tree",
      run: "Started the 6-Hour Clock",
      venue: "Locked Coordinates: Steve Jobs Hall",
      rulebook: "Mastered the Rulebook",
      mentor: "Met the Resource Person",
      rewards: "Inspected the Loot Chests",
      faq: "Checked the Inventory FAQ",
      respawn: "Respawn Point Activated",
      konami: "Creative mode unlocked",
    } as Record<string, string>,
  },
} as const;

export type EventContent = typeof eventContent;
