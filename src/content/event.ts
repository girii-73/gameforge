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

export interface EventDayDetails {
  id: string;
  questTag: string;
  title: string;
  subtitle: string;
  date: string;
  shortDate: string;
  reportingTime: string;
  reportingTimeTodo?: boolean;
  timeLabel: string;
  venue: string;
  directions: string;
  directionsTodo?: boolean;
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
  locked?: boolean;
  todo?: boolean;
}

export interface VenueLogistic {
  title: string;
  short: string;
  detail: string;
  icon: "ticket" | "compass" | "laptop" | "bolt" | "apple" | "badge";
  todo?: boolean;
}

export interface MentorProfile {
  slug: string;
  name: string;
  role: string;
  photo: string | null;
  photoTodo?: boolean;
  expectedPhotoPath: string;
  bio: string;
  bioTodo?: boolean;
  linkLabel?: string;
  linkHref: string;
  linkPlatform?: "instagram" | "linkedin";
  linkTodo?: boolean;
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
 * - Event: GameForge (in-person, 1 day, Unity-focused)
 * - Organiser: IEEE SSIT SEC Student Branch
 * - Campus & Venue: Apple Hall, Sri Sairam Engineering College
 * - Date: Wednesday, 20 January 2027 (provisional reporting: 9:00 AM IST)
 * - Resource persons: Ganesha (@ganesha.waves) and Tharun Venkata Sai
 *   (Founder, 4friends interactive)
 *
 * Fields with `todo: true` mark items still to be finalised or expanded later.
 */
export const eventContent = {
  meta: {
    title: "GameForge — 1-Day In-Person Unity Game Dev Event",
    description:
      "GameForge is a one-day, in-person Unity game development event hosted by IEEE SSIT SEC Student Branch at Apple Hall, Sri Sairam Engineering College on 20 January 2027, led by Ganesha and Tharun Venkata Sai.",
    siteUrl: "https://gameforge-ssit.vercel.app",
    keywords: [
      "GameForge",
      "IEEE SSIT SEC Student Branch",
      "Unity",
      "Unity Game Development",
      "Game Development",
      "Sri Sairam Engineering College",
      "Apple Hall",
      "Ganesha",
      "Tharun Venkata Sai",
      "4friends interactive",
    ],
  },

  brand: {
    name: "GameForge",
    wordmark: "GAMEFORGE",
    organiser: "IEEE SSIT SEC Student Branch",
    tagline:
      "Learn Unity from game dev mentors at Sri Sairam Engineering College.",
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
    subtext: "Loading Apple Hall chunk",
    chunkLabel: "CHUNK: APPLE HALL",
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
    seed: "GAMEFORGE-UNITY-2027",
    footerHint: "Press / for commands · Mine 7 hidden diamonds · Try the classic code",
    loaderTips: [
      "Loading Apple Hall chunk at Sri Sairam Engineering College...",
      "Tip: Save your scene. Then save it again.",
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
      subtitle: "Hosted at Apple Hall, Sri Sairam Engineering College",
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
          entries: ["Apple Hall", "Sri Sairam Engineering College"],
        },
        {
          role: "Resource Persons",
          entries: [
            "Ganesha",
            "Tharun Venkata Sai (Founder, 4friends interactive)",
          ],
        },
      ],
    },
  },

  nav: {
    items: [
      { label: "Home", href: "#hero" },
      { label: "Quest", href: "#quests" },
      { label: "Menu", href: "#skill-tree" },
      { label: "Schedule", href: "#schedule" },
      { label: "Venue", href: "#venue" },
      { label: "Mentors", href: "#mentors" },
      { label: "FAQ", href: "#faq" },
    ] satisfies NavItem[],
    cta: {
      label: "Register",
    },
  },

  hero: {
    wordmark: "GAMEFORGE",
    organiserLine: "Organised by IEEE SSIT SEC Student Branch",
    mentorsLine: "Led by Ganesha and Tharun Venkata Sai",
    typingLines: [
      "Learn Unity.",
      "Learn from game dev mentors.",
      "Level up your game dev skills.",
    ],
    chips: ["ON CAMPUS", "1 DAY", "UNITY"],
    heroLocation: "Sri Sairam Engineering College",
    locationLine: "Apple Hall, Sri Sairam Engineering College",
    splashTexts: [
      "Now with 100% fewer null pointers!",
      "Save your scene. Then save it again!",
      "Ctrl+S is your strongest power-up!",
      "One engine, infinite possibilities!",
      "Prefab applied successfully!",
    ],
    countdown: {
      label: "Countdown to Reporting Time (9:00 AM IST)",
      timezone: "Asia/Kolkata",
      targetIso: "2027-01-20T09:00:00+05:30",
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
      label: "View the quest",
      href: "#quests",
    },
    eligibilityLine:
      "Open to engineering students of any college | Beginners welcome | Free to register",
    eligibilityTodo: true,
  },

  worldInfo: {
    badge: "WORLD INFO",
    heading: "Enter the Forge. Level Up with Unity.",
    shortParagraph:
      "One-day, in-person Unity game dev event at Apple Hall, Sri Sairam Engineering College on 20 January 2027, led by Ganesha and Tharun Venkata Sai (Founder, 4friends interactive). Session details announcing soon.",
    paragraph:
      "GameForge is a one-day, in-person Unity game development event hosted by IEEE SSIT SEC Student Branch at Apple Hall, Sri Sairam Engineering College on 20 January 2027. Two resource persons, Ganesha and Tharun Venkata Sai (Founder, 4friends interactive), will lead the day. Session details will be announced soon.",
    expandLabel: "Read full brief",
    collapseLabel: "Show less",
    stats: [
      {
        value: 1,
        suffix: "",
        label: "Day",
        sublabel: "20 Jan 2027 on campus",
      },
      {
        value: 2,
        suffix: "",
        label: "Mentors",
        sublabel: "Ganesha & Tharun Venkata Sai",
      },
      {
        value: 1,
        suffix: "",
        label: "Engine (Unity)",
        sublabel: "Focused game dev day",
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

  eventDay: {
    id: "unity-day",
    questTag: "MAIN QUEST · UNITY",
    title: "Unity Game Dev Day",
    subtitle: "In-person Unity session led by two resource persons",
    date: "Wednesday, 20 January 2027",
    shortDate: "20 Jan 2027",
    reportingTime: "9:00 AM IST",
    reportingTimeTodo: true,
    timeLabel: "9:00 AM IST (provisional) · Schedule announcing soon",
    venue: "Apple Hall, Sri Sairam Engineering College",
    directions: "Directions announcing soon",
    directionsTodo: true,
    summary:
      "An in-person Unity game development day hosted by IEEE SSIT SEC Student Branch at Apple Hall, led by Ganesha and Tharun Venkata Sai.",
    highlights: [
      "Unity-focused day",
      "Two resource persons",
      "In person at Apple Hall",
      "Session topics announcing soon",
    ],
    tapHint: "Hover or tap to inspect quest",
    accent: "grass",
  } satisfies EventDayDetails,

  quests: {
    badge: "MAIN QUEST",
    heading: "One Day. One Engine. Unity.",
    subheading:
      "Hover or tap the quest card to inspect confirmed event details.",
    labels: {
      date: "DATE",
      time: "REPORTING",
      venue: "VENUE",
      briefing: "OVERVIEW",
      tapToFlip: "Tap to flip",
      flipBack: "Tap to return",
    },
  },

  skillTree: {
    badge: "WHAT'S ON THE MENU",
    heading: "What's on the Menu",
    subheading:
      "A single focused day around Unity — detailed session topics announcing soon.",
    tiles: [
      {
        id: "unity-engine",
        title: "Unity Engine",
        xpBadge: "CORE FOCUS",
        short: "Core focus of the day around Unity game development.",
        blurb: "The entire event centres on getting hands-on with the Unity game engine.",
        tags: ["Unity", "Core Focus", "Topics Announcing Soon"],
        icon: "pickaxe",
        accentColor: "#5DAE3B",
        todo: true,
      },
      {
        id: "mentor-sessions",
        title: "Mentor Sessions",
        xpBadge: "TWO MENTORS",
        short: "Guided by Ganesha and Tharun Venkata Sai.",
        blurb:
          "Two resource persons, Ganesha and Tharun Venkata Sai (Founder, 4friends interactive), lead the day.",
        tags: ["Ganesha", "Tharun Venkata Sai", "4friends interactive"],
        icon: "compass",
        accentColor: "#4AEDD9",
        todo: true,
      },
      {
        id: "topics-locked",
        title: "Session topics unlocking soon",
        xpBadge: "LOCKED · PENDING",
        short: "Session topics announcing soon.",
        blurb: "Exact session topics and hands-on focus areas will be shared once finalised.",
        tags: ["Announcing Soon", "Apple Hall", "20 Jan 2027"],
        icon: "redstone",
        accentColor: "#FCDB05",
        locked: true,
        todo: true,
      },
    ] satisfies SkillNode[],
  },

  runTimeline: {
    badge: "EVENT DAY SCHEDULE",
    heading: "Event Day Schedule",
    subheading: "Wednesday, 20 January 2027 · Apple Hall, Sri Sairam Engineering College",
    teaserBadge: "ANNOUNCING SOON",
    teaserHeading: "Session-by-session schedule coming soon",
    teaserBody:
      "Wednesday, 20 January 2027 · Reporting at 9:00 AM IST · The session-by-session schedule will be shared once finalised.",
    scheduleTodo: true,
  },

  venue: {
    badge: "OVERWORLD VENUE",
    arenaLabel: "ON-CAMPUS VENUE",
    heading: "Apple Hall",
    institution: "Sri Sairam Engineering College",
    subheading:
      "In-person on Wednesday, 20 January 2027. Report by 9:00 AM IST with a valid college ID.",
    directionsLabel: "DIRECTIONS",
    directions: "Directions announcing soon",
    directionsTodo: true,
    maps: {
      url: "https://maps.google.com/?q=Sri+Sairam+Engineering+College",
      label: "Open in Google Maps",
      todo: true,
    },
    logistics: [
      {
        title: "Check-In",
        short: "Report by 9:00 AM IST; carry a valid college ID.",
        detail:
          "Report by 9:00 AM IST; carry a valid college ID and show it at check-in. Entry may be refused without it.",
        icon: "ticket",
      },
      {
        title: "Directions",
        short: "Exact location inside the campus announcing soon.",
        detail:
          "Apple Hall is at Sri Sairam Engineering College. Exact location and directions inside the campus will be shared before the event.",
        icon: "compass",
        todo: true,
      },
      {
        title: "What to Bring",
        short: "Valid college ID, laptop with charger, and an Ethernet cable.",
        detail:
          "Bring a valid college ID, laptop with charger, and an Ethernet cable. Unity setup instructions will be shared before the event.",
        icon: "laptop",
        todo: true,
      },
      {
        title: "Power & Network",
        short: "Power sockets and hall Ethernet available; bring your own cable.",
        detail:
          "Power sockets are available across Apple Hall, and the hall provides wired Ethernet connectivity rather than relying on Wi-Fi, so bring your own Ethernet cable.",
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
    badge: "GUIDELINES",
    heading: "Event Guidelines",
    subheading: "Official participant guidelines ahead of the event at Apple Hall.",
    teaserBadge: "ANNOUNCING SOON",
    teaserHeading: "Full guidelines will be announced soon",
    teaserBody:
      "Detailed event-day instructions and activity guidelines will be shared by the organisers before the event. Meanwhile, review the event Terms & Conditions.",
    termsButtonLabel: "Read Terms & Conditions",
    todo: true,
  },

  mentors: {
    badge: "RESOURCE PERSONS",
    heading: "Meet the Mentors",
    subheading: "Your resource persons for the day",
    photoComingSoon: "Photo coming soon",
    // Expected asset locations when photos arrive:
    // public/mentors/ganesha.jpg -> photo: "/mentors/ganesha.jpg"
    // public/mentors/tharun-venkata-sai.jpg -> photo: "/mentors/tharun-venkata-sai.jpg"
    items: [
      {
        slug: "ganesha",
        name: "Ganesha",
        role: "Resource person",
        photo: null,
        photoTodo: true,
        expectedPhotoPath: "/public/mentors/ganesha.jpg",
        bio: "",
        bioTodo: true,
        linkLabel: "@ganesha.waves",
        linkHref: "https://www.instagram.com/ganesha.waves/",
        linkPlatform: "instagram",
      },
      {
        slug: "tharun-venkata-sai",
        name: "Tharun Venkata Sai",
        role: "Founder, 4friends interactive",
        photo: null,
        photoTodo: true,
        expectedPhotoPath: "/public/mentors/tharun-venkata-sai.jpg",
        bio: "",
        bioTodo: true,
        linkLabel: "",
        linkHref: "",
        linkTodo: true,
      },
    ] satisfies MentorProfile[],
  },

  rewards: {
    showRewards: true,
    badge: "LOOT CHESTS",
    heading: "Prizes & Rewards",
    subheading: "Prize details are currently locked until official confirmation.",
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
          "GameForge is a one-day, in-person event on Wednesday, 20 January 2027 at Apple Hall, Sri Sairam Engineering College. Provisional reporting time is 9:00 AM IST; carry a valid college ID. Exact directions inside the campus are announcing soon.",
      },
      {
        slot: "02",
        question: "What should I bring, and what software is required?",
        answer:
          "Bring a valid college ID, a laptop with its charger, and an Ethernet cable. Unity setup instructions will be shared before the event.",
      },
      {
        slot: "03",
        question: "What will happen on the event day?",
        answer:
          "It is a Unity-focused day led by two resource persons. The schedule and session topics will be announced soon.",
        todo: true,
      },
      {
        slot: "04",
        question: "Who are the resource persons?",
        answer:
          "Ganesha (@ganesha.waves) and Tharun Venkata Sai, Founder of 4friends interactive.",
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
          "Power sockets are available, and Apple Hall has wired Ethernet connectivity instead of relying on Wi-Fi — please bring your own Ethernet cable. Refreshments are provided for all participants, while food is provided for participants from outside colleges only.",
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
          "Yes — beginners are fully welcome! Whether you are completely new to Unity or already tinkering with games, you are welcome to join us at Apple Hall.",
      },
    ] satisfies FaqItem[],
  },

  respawn: {
    badge: "RESPAWN POINT",
    heading: "Ready to Level Up with Unity?",
    subheading:
      "Learn Unity from game dev mentors at Sri Sairam Engineering College. Hold the block to review Terms & Conditions and register for Apple Hall.",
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
        body: "GameForge is an in-person, one-day event held on 20 January 2027 at Apple Hall, Sri Sairam Engineering College. Participants must report by 9:00 AM.",
      },
      {
        id: 4,
        title: "Identification",
        body: "Carry a valid college ID and show it at check-in. Entry may be refused without it.",
      },
      {
        id: 5,
        title: "What to bring",
        body: "A laptop with charger and an Ethernet cable. Power sockets and Ethernet connectivity are available at the hall; do not rely on Wi-Fi. Participants are responsible for their own devices and belongings.",
      },
      {
        id: 6,
        title: "Software",
        body: "Participants must set up Unity on their laptops before the event. Setup instructions will be shared by the organisers.",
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
        title: "Rules, activities and prizes",
        body: "These will be announced by the organisers before the event. Participants agree to follow them once published.",
      },
      {
        id: 11,
        title: "Original work",
        body: "Any project or code created during the event must be the participant's own work. Third-party or free-licence assets must be credited. Plagiarism may lead to disqualification.",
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
    venue: "Apple Hall, Sri Sairam Engineering College",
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
        href: "https://www.linkedin.com/company/ieee-ssit-sec/",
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
      quests: "Accepted the Unity Quest",
      "skill-tree": "Checked What's on the Menu",
      schedule: "Checked Event Day Schedule",
      venue: "Locked Coordinates: Apple Hall",
      guidelines: "Visited Event Guidelines",
      mentors: "Met the Resource Persons",
      rewards: "Spotted the Locked Chests",
      faq: "Checked the Inventory FAQ",
      respawn: "Respawn Point Activated",
      konami: "Creative mode unlocked",
    } as Record<string, string>,
  },
} as const;

export type EventContent = typeof eventContent;
