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
  timeTodo?: boolean;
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
  todo?: boolean;
}

export interface VenueLogistic {
  title: string;
  short: string;
  detail: string;
  icon: "ticket" | "laptop" | "bolt" | "apple" | "badge";
  todo?: boolean;
}

export interface RewardChest {
  tier: string;
  title: string;
  note: string;
  accent: "gold" | "diamond" | "grass";
  todo?: boolean;
}

export interface FaqItem {
  slot: string;
  question: string;
  answer: string;
  todo?: boolean;
}

export interface SocialLink {
  label: string;
  icon: "instagram" | "linkedin";
  href: string;
}

export interface TermsClause {
  id: number;
  title: string;
  body: string;
}

/**
 * SINGLE SOURCE OF TRUTH FOR GAMEFORGE CONTENT
 * ---------------------------------------------------------------------------
 * Confirmed facts:
 * - Event: GameForge (in-person, 2 days)
 * - Organiser: IEEE SSIT SEC Student Branch
 * - Campus & Venue: Steve Jobs Hall, First Floor (behind LeoMuthu Stadium),
 *   Sri Sairam Engineering College
 * - Dates: Thursday, 7 January 2027 (Day 1) & Friday, 8 January 2027 (Day 2)
 * - Reporting Time: 9:00 AM IST on both days (target: 2027-01-07T09:00:00+05:30)
 * - Day 1 "Learn": game development fundamentals, Blender (3D modelling),
 *   and Unreal Engine systems
 * - Day 2 "Build": 6-hour on-site Sprintathon building a game using Day 1 skills
 *
 * Fields with `todo: true` mark items still to be finalised or replaced later.
 */
export const eventContent = {
  meta: {
    title: "GameForge — 2-Day In-Person Game Dev & Sprintathon",
    description:
      "GameForge is an in-person 2-day game development event by IEEE SSIT SEC Student Branch at Steve Jobs Hall, Sri Sairam Engineering College. Day 1: Learn game dev fundamentals, Blender & Unreal Engine systems. Day 2: 6-hour on-site Sprintathon.",
    siteUrl: "https://gameforge-ssit.vercel.app",
    keywords: [
      "GameForge",
      "IEEE SSIT SEC Student Branch",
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
    organiser: "IEEE SSIT SEC Student Branch",
    tagline:
      "Learn game development fundamentals, Blender (3D modelling) & Unreal Engine systems. Build a game in 6 hours.",
    disclaimer: "Minecraft-inspired. Not affiliated with Mojang or Microsoft.",
  },

  registration: {
    // Set the official Google Form URL once live, then set todo: false
    formUrl: "",
    todo: true,
    isFree: true,
    isFreeTodo: true,
    openLabel: "Register",
    closedLabel: "Registration opens soon",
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
    enableIdleMob: true,
    enableDayNight: true,
    enableCredits: true,
    seed: "GAMEFORGE-SAIRAM-2027",
    footerHint: "Press / for commands · Mine 7 hidden diamonds · Try the classic code",
    loaderTips: [
      "Loading Steve Jobs Hall chunk (First Floor, behind LeoMuthu Stadium)...",
      "Tip: Bring a valid college ID, laptop with charger, and an Ethernet cable...",
      "Press / on the page to open the secret GameForge console...",
      "Hint: 7 hidden diamond ores are tucked across the biomes...",
    ],
    consoleTitle: "GAMEFORGE CONSOLE",
    consolePlaceholder: "Type a command (try /help, Tab to autocomplete)...",
    dayLabel: "DAY SKY",
    nightLabel: "NIGHT SKY",
    mobNames: ["forge-golem", "spark-beetle", "moss-slime"],
    treasureModal: {
      badge: "7 / 7 DIAMONDS",
      heading: "Congratulations! Secret Treasure Room Unlocked",
      message:
        "Congratulations! You mined all 7 hidden diamond ores tucked across the GameForge world.",
      closeButton: "Back to World",
      creditsButton: "View Secret Credits",
    },
    credits: {
      badge: "TREASURE CREDITS UNLOCKED",
      heading: "GameForge World Credits",
      subtitle: "Built for Steve Jobs Hall, Sri Sairam Engineering College",
      lockedHeading: "Treasure Room Sealed",
      lockedBody:
        "Find and click all 7 hidden Diamond Ores across the main page first to unlock this secret credits room.",
      backHome: "Return to Overworld",
      sections: [
        {
          role: "Organiser",
          entries: ["IEEE SSIT SEC Student Branch"],
        },
        {
          role: "On-Campus Venue",
          entries: [
            "Steve Jobs Hall, First Floor (behind LeoMuthu Stadium)",
            "Sri Sairam Engineering College",
          ],
        },
        {
          role: "Day 1 Resource Person",
          entries: ["Resource person to be announced"],
          todo: true,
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
    },
  },

  hero: {
    wordmark: "GAMEFORGE",
    organiserLine: "Organised by IEEE SSIT SEC Student Branch",
    typingLines: [
      "Learn Blender.",
      "Master Unreal systems.",
      "Ship a game in 6 hours.",
    ],
    chips: ["On Campus", "2 Days", "1 Game"],
    heroLocation: "Sri Sairam Engineering College",
    locationLine:
      "Steve Jobs Hall, First Floor (behind LeoMuthu Stadium), Sri Sairam Engineering College",
    splashTexts: [
      "Now with 100% fewer null pointers!",
      "Don't forget to apply scale!",
      "Ctrl+S is your strongest power-up!",
      "6 hours, 1 game build!",
      "Default cube sacrificed!",
    ],
    countdown: {
      label: "Countdown to Day 1 Reporting (9:00 AM IST)",
      timezone: "Asia/Kolkata",
      targetIso: "2027-01-07T09:00:00+05:30",
      units: {
        days: "DAYS",
        hours: "HRS",
        minutes: "MIN",
        seconds: "SEC",
      },
    },
    primaryCta: {
      label: "Register",
    },
    secondaryCta: {
      label: "View the quests",
      href: "#quests",
    },
    eligibilityLine:
      "Open to engineering students of any college | Beginners welcome | Free to register",
    eligibilityTodo: true,
  },

  worldInfo: {
    badge: "WORLD INFO",
    heading: "Enter the Forge. Build on Site.",
    shortParagraph:
      "Two days in person at Steve Jobs Hall, Sri Sairam Engineering College on 7 & 8 January 2027. Day 1: learn game dev, Blender 3D and Unreal systems. Day 2: build a game on site in 6 hours.",
    paragraph:
      "GameForge is a two-day, in-person game development event hosted by IEEE SSIT SEC Student Branch at Steve Jobs Hall, Sri Sairam Engineering College on 7 & 8 January 2027. Day 1 introduces game development fundamentals, Blender for 3D modelling, and Unreal Engine systems. Day 2 turns the hall into a 6-hour Sprintathon where participants build a game on site using what they learned on Day 1.",
    expandLabel: "Read full brief",
    collapseLabel: "Show less",
    stats: [
      {
        value: 2,
        suffix: "",
        label: "Days",
        sublabel: "7 & 8 Jan 2027 on campus",
      },
      {
        value: 6,
        suffix: " Hours",
        label: "Sprintathon",
        sublabel: "Day 2 on-site build",
      },
      {
        value: 1,
        suffix: "",
        label: "Game",
        sublabel: "Built from Day 1 skills",
      },
      {
        value: 0,
        suffix: "∞",
        label: "Ideas",
        sublabel: "Beginners fully welcome",
        isInfinity: true,
      },
    ] satisfies StatTile[],
  },

  quests: {
    badge: "TWO QUESTS",
    heading: "Day 1 Learn. Day 2 Build.",
    subheading:
      "Hover or tap a quest card to inspect what is confirmed for each day.",
    labels: {
      date: "DATE",
      time: "REPORTING",
      venue: "VENUE",
      briefing: "OVERVIEW",
      tapToFlip: "Tap to flip",
      flipBack: "Tap to return",
    },
    items: [
      {
        id: "day-1",
        questTag: "QUEST 01 · LEARN",
        title: 'Day 1: "Learn"',
        subtitle: "Game Dev Fundamentals, Blender & Unreal Engine Systems",
        date: "Thursday, 7 January 2027",
        time: "9:00 AM IST · Schedule details coming soon",
        timeTodo: true,
        // Stored per day so Day 1 and Day 2 venues can be updated independently
        venue:
          "Steve Jobs Hall, First Floor (behind LeoMuthu Stadium), Sri Sairam Engineering College",
        summary:
          "A resource person walks you through game development fundamentals, Blender (3D modelling), and Unreal Engine systems.",
        highlights: [
          "Game development fundamentals",
          "Blender for 3D modelling",
          "Unreal Engine systems",
          "Schedule details coming soon",
        ],
        tapHint: "Hover or tap to inspect quest",
        accent: "grass",
      },
      {
        id: "day-2",
        questTag: "QUEST 02 · BUILD",
        title: 'Day 2: "Build"',
        subtitle: "6-Hour On-Site Game Sprintathon",
        date: "Friday, 8 January 2027",
        time: "9:00 AM IST · Schedule details coming soon",
        timeTodo: true,
        // Stored per day so Day 1 and Day 2 venues can be updated independently
        venue:
          "Steve Jobs Hall, First Floor (behind LeoMuthu Stadium), Sri Sairam Engineering College",
        summary:
          "A 6-hour on-site Sprintathon at Steve Jobs Hall where you build a game based on what was taught on Day 1.",
        highlights: [
          "6-hour on-site Sprintathon format",
          "Build a game using Day 1 lessons",
          "Report at 9:00 AM IST · carry valid college ID",
          "Schedule details coming soon",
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
      "Core tracks covered on Day 1 before the 6-hour Sprintathon begins.",
    tiles: [
      {
        id: "fundamentals",
        title: "Game Dev Fundamentals",
        xpBadge: "TRACK 01 · CORE",
        short: "Core principles behind how games come together.",
        blurb: "Core principles behind how interactive games are designed and structured.",
        tags: ["Game Dev", "Day 1", "Announcing Soon"],
        icon: "pickaxe",
        accentColor: "#5DAE3B",
        todo: true,
      },
      {
        id: "blender",
        title: "Blender (3D Modelling)",
        xpBadge: "TRACK 02 · 3D ART",
        short: "Introduction to 3D modelling using Blender.",
        blurb: "Introduction to crafting 3D models and assets using Blender.",
        tags: ["Blender", "3D Modelling", "Announcing Soon"],
        icon: "anvil",
        accentColor: "#F97316",
        todo: true,
      },
      {
        id: "unreal",
        title: "Unreal Engine Systems",
        xpBadge: "TRACK 03 · ENGINE",
        short: "Building interactive gameplay with Unreal Engine systems.",
        blurb: "Understanding Unreal Engine systems to connect your game elements.",
        tags: ["Unreal Engine", "Systems", "Announcing Soon"],
        icon: "redstone",
        accentColor: "#4AEDD9",
        todo: true,
      },
      {
        id: "day2-flow",
        title: "Day 2 Sprintathon",
        xpBadge: "TRACK 04 · BUILD",
        short: "Six hours on site to build a game from Day 1 lessons.",
        blurb: "A 6-hour on-site Sprintathon where you build a game based on Day 1.",
        tags: ["Sprintathon", "6 Hours", "Announcing Soon"],
        icon: "compass",
        accentColor: "#FCDB05",
        todo: true,
      },
    ] satisfies SkillNode[],
  },

  runTimeline: {
    badge: "THE 6-HOUR RUN",
    heading: "Day 2 Sprintathon Flow",
    subheading:
      "Friday, 8 January 2027 · Reporting at 9:00 AM IST · 6-hour on-site Sprintathon.",
    hotbarLabel: "SPRINT HOTBAR",
    hotbarStatusSuffix: "6-HR SPRINTATHON",
    teaserBadge: "ANNOUNCING SOON",
    teaserHeading: "Hour-by-hour schedule coming soon",
    teaserBody:
      "The 6-hour Sprintathon on Friday, 8 January 2027 starts after 9:00 AM IST reporting at Steve Jobs Hall. Exact start, break, and end timings will be shared once finalised.",
    scheduleTodo: true,
  },

  venue: {
    badge: "OVERWORLD VENUE",
    arenaLabel: "ON-CAMPUS ARENA",
    heading: "Steve Jobs Hall",
    directions: "First Floor (behind LeoMuthu Stadium)",
    institution: "Sri Sairam Engineering College",
    subheading:
      "In-person on both days (7 & 8 January 2027). Report by 9:00 AM IST with a valid college ID.",
    address: "First Floor (behind LeoMuthu Stadium), Sri Sairam Engineering College",
    maps: {
      url: "https://maps.google.com/?q=Sri+Sairam+Engineering+College",
      label: "Open in Google Maps",
      todo: true,
    },
    logistics: [
      {
        title: "Check-In",
        short: "Report by 9:00 AM IST on both days; carry a valid college ID.",
        detail:
          "Reporting time is 9:00 AM IST on both 7 and 8 January 2027. Carry a valid college ID and show it at check-in; entry may be refused without it.",
        icon: "ticket",
      },
      {
        title: "What to Bring",
        short: "Valid college ID, laptop with charger, and an Ethernet cable.",
        detail:
          "Bring a valid college ID, a laptop with its charger, and an Ethernet cable. Required software setup details will be shared after the resource person is finalised.",
        icon: "laptop",
        todo: true,
      },
      {
        title: "Power & Network",
        short: "Power sockets and hall Ethernet available; bring your own cable.",
        detail:
          "Power sockets are available across the hall. Steve Jobs Hall provides wired Ethernet connectivity rather than relying on Wi-Fi, so bring your own Ethernet cable.",
        icon: "bolt",
      },
      {
        title: "Food & Refreshments",
        short: "Refreshments for all; food for outside-college participants only.",
        detail:
          "Refreshments are provided for all participants on site. Food is provided for participants from outside colleges only.",
        icon: "apple",
      },
      {
        title: "Certificates & OD",
        short: "Certificates for all; internal OD via team, external via own college.",
        detail:
          "Participation certificates are provided to all participants. On-Duty (OD) for internal Sri Sairam participants is processed by the event management team; external participants arrange OD with their own institution.",
        icon: "badge",
      },
    ] satisfies VenueLogistic[],
  },

  rulebook: {
    badge: "RULEBOOK",
    heading: "Sprintathon Rules",
    subheading: "Official guidelines ahead of the Day 2 floor.",
    teaserBadge: "ANNOUNCING SOON",
    teaserHeading: "Full Sprintathon rules will be announced soon",
    teaserBody:
      "Team size limits, submission steps, and evaluation criteria will be shared by the organisers before Day 2. Meanwhile, review the event Terms & Conditions.",
    termsButtonLabel: "Read Terms & Conditions",
    todo: true,
  },

  mentor: {
    badge: "RESOURCE PERSON",
    heading: "Meet the Mentor",
    subheading:
      "Guiding Day 1 in game development fundamentals, Blender, and Unreal Engine systems.",
    lockedTag: "LOCKED · SLOT PENDING",
    title: "Resource person to be announced",
    subtitle: "Announcing soon",
    note: "Our Day 1 speaker covering game development fundamentals, Blender (3D modelling), and Unreal Engine systems will be announced shortly.",
    topics: ["Game Dev", "Blender 3D", "Unreal Systems"],
    todo: true,
  },

  rewards: {
    showRewards: true,
    badge: "LOOT CHESTS",
    heading: "Prizes & Rewards",
    subheading: "Prize details are currently locked until final confirmation.",
    todo: true,
    chests: [
      {
        tier: "GOLD CHEST · LOCKED",
        title: "Prizes will be revealed soon",
        note: "Locked until official announcement",
        accent: "gold",
        todo: true,
      },
      {
        tier: "DIAMOND CHEST · LOCKED",
        title: "Prizes will be revealed soon",
        note: "Locked until official announcement",
        accent: "diamond",
        todo: true,
      },
      {
        tier: "EMERALD CHEST · LOCKED",
        title: "Prizes will be revealed soon",
        note: "Locked until official announcement",
        accent: "grass",
        todo: true,
      },
    ] satisfies RewardChest[],
  },

  faq: {
    badge: "INVENTORY",
    heading: "FAQ",
    subheading:
      "Select an inventory slot for confirmed answers on venue, gear, food, OD, and registration.",
    items: [
      {
        slot: "01",
        question: "Where is GameForge held, and when should I report?",
        answer:
          "GameForge is an in-person, two-day event on Thursday, 7 January 2027 and Friday, 8 January 2027 at Steve Jobs Hall, First Floor (behind LeoMuthu Stadium), Sri Sairam Engineering College. Reporting time on both days is 9:00 AM IST; full schedule details are coming soon.",
      },
      {
        slot: "02",
        question: "What should I bring, and what software is required?",
        answer:
          "Bring a valid college ID, a laptop with its charger, and an Ethernet cable. Required software setup details will be shared after the resource person is finalised.",
      },
      {
        slot: "03",
        question: "What is the allowed team size for Day 2?",
        answer: "Announcing soon.",
        todo: true,
      },
      {
        slot: "04",
        question: "What will we learn on Day 1 and build on Day 2?",
        answer:
          "Day 1 covers game development fundamentals, Blender (3D modelling), and Unreal Engine systems. Day 2 is a 6-hour on-site Sprintathon where participants build a game based on what was taught on Day 1.",
      },
      {
        slot: "05",
        question: "Will participants receive certificates or OD?",
        answer:
          "Certificates are provided for all participants. Internal Sri Sairam participants' On-Duty (OD) is processed by the event management team, while external participants arrange OD with their own institution.",
      },
      {
        slot: "06",
        question: "Are power sockets, network, food, and refreshments provided?",
        answer:
          "Power sockets are available, and the hall has wired Ethernet connectivity instead of relying on Wi-Fi — please bring your own Ethernet cable. Refreshments are provided for all participants, while food is provided for participants from outside colleges only.",
      },
      {
        slot: "07",
        question: "Who can participate?",
        answer:
          "GameForge is open to all game development enthusiasts and engineering students of any college.",
      },
      {
        slot: "08",
        question: "Is registration free?",
        answer:
          "Registration is currently free. Any change will be announced through the official Instagram page.",
        todo: true,
      },
      {
        slot: "09",
        question: "Are beginners welcome?",
        answer:
          "Yes — beginners are fully welcome! Day 1 starts from game development fundamentals, Blender (3D modelling), and Unreal Engine systems before the Day 2 Sprintathon.",
      },
    ] satisfies FaqItem[],
  },

  respawn: {
    badge: "RESPAWN POINT",
    heading: "Ready to Forge Your Game?",
    subheading:
      "Claim your in-person seat at Steve Jobs Hall, Sri Sairam Engineering College. Hold the block to review Terms & Conditions and register.",
    holdLabel: "Hold to join the world",
    holdingLabel: "Charging spawn...",
    completedLabel: "Terms unlocked! Opening...",
    fallbackLabel: "Open registration link directly",
  },

  organiserStrip: {
    organiserLabel: "ORGANISED BY",
    organiser: "IEEE SSIT SEC Student Branch",
    hostLabel: "HOST CAMPUS",
    hostCampus: "Sri Sairam Engineering College",
  },

  terms: {
    badge: "BOOK & QUILL · T&C",
    heading: "Terms & Conditions",
    subheading: "Review all terms carefully before proceeding to registration.",
    scrollHint: "Scroll to the end to unlock the checkbox",
    unlockedAnnouncement:
      "You have reached the end. The agreement checkbox is now unlocked.",
    checkboxLabel: "I have read and agree to the Terms & Conditions",
    closeLabel: "Close",
    footerLinkLabel: "Terms & Conditions",
    items: [
      {
        id: 1,
        title: "Eligibility",
        body: "GameForge is open to game development enthusiasts and engineering students of any college. Beginners are welcome.",
      },
      {
        id: 2,
        title: "Registration",
        body: "Participants must register through the official Google Form. Registration is currently free; any change will be announced on the official Instagram page.",
      },
      {
        id: 3,
        title: "Venue and attendance",
        body: "GameForge is an in-person event held on 7 and 8 January 2027 at Steve Jobs Hall (first floor, behind LeoMuthu Stadium), Sri Sairam Engineering College. Participants must report by 9:00 AM on both days. Day 2 is a 6-hour Sprintathon.",
      },
      {
        id: 4,
        title: "Identification",
        body: "Carry a valid college ID on both days and show it at check-in. Entry may be refused without it.",
      },
      {
        id: 5,
        title: "What to bring",
        body: "A laptop with charger and an Ethernet cable. Power sockets and Ethernet connectivity are available at the hall; do not rely on Wi-Fi. Participants are responsible for their own devices and belongings.",
      },
      {
        id: 6,
        title: "Software",
        body: "Participants must have the required software set up on their laptops. Details will be shared after the resource person is confirmed.",
      },
      {
        id: 7,
        title: "Food and refreshments",
        body: "Refreshments are provided to all participants. Food is provided only to participants from outside colleges.",
      },
      {
        id: 8,
        title: "Certificates",
        body: "Certificates will be provided to participants.",
      },
      {
        id: 9,
        title: "On-Duty (OD)",
        body: "OD for internal participants will be processed by the event management team. External participants must arrange OD with their own institution.",
      },
      {
        id: 10,
        title: "Teams, rules, judging and prizes",
        body: "These will be announced by the organisers before the event. Participants agree to follow them once published.",
      },
      {
        id: 11,
        title: "Original work",
        body: "Games built during the Sprintathon must be the participants' own work created during the event. Third-party or free-licence assets must be credited. Plagiarism may lead to disqualification.",
      },
      {
        id: 12,
        title: "Conduct",
        body: "Participants must behave respectfully and follow hall rules and the instructions of the coordinators. Misconduct or damage to college property may lead to removal from the event and loss of certificate.",
      },
      {
        id: 13,
        title: "Photography",
        body: "Photos and videos may be taken during the event for IEEE SSIT SEC Student Branch publicity. By attending, participants consent to this.",
      },
      {
        id: 14,
        title: "Changes",
        body: "The schedule, venue or format may change. Updates will be shared through official channels.",
      },
      {
        id: 15,
        title: "Final authority",
        body: "Decisions are subject to Event Coordinators.",
      },
    ] satisfies TermsClause[],
  },

  footer: {
    organiserLabel: "ORGANISER",
    organiser: "IEEE SSIT SEC Student Branch",
    venueLabel: "VENUE",
    venue:
      "Steve Jobs Hall, First Floor (behind LeoMuthu Stadium), Sri Sairam Engineering College",
    contact: {
      // Set visible: true once an official contact email/handle is available
      visible: false,
      label: "CONTACT",
      value: "",
      todo: true,
    },
    linksHeading: "OFFICIAL LINKS",
    links: [
      {
        label: "Instagram",
        icon: "instagram",
        href: "https://www.instagram.com/ieee_ssit_sairam/",
      },
      {
        label: "LinkedIn",
        icon: "linkedin",
        href: "https://www.linkedin.com/company/ieee_ssit_sec/",
      },
    ] satisfies SocialLink[],
    finalAuthorityLine: "Decisions are subject to Event Coordinators.",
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
      run: "Checked the 6-Hour Clock",
      venue: "Locked Coordinates: Steve Jobs Hall",
      rulebook: "Visited the Rulebook",
      mentor: "Checked Resource Person Status",
      rewards: "Spotted the Locked Chests",
      faq: "Checked the Inventory FAQ",
      respawn: "Respawn Point Activated",
      konami: "Creative mode unlocked",
    } as Record<string, string>,
  },
} as const;

export type EventContent = typeof eventContent;
