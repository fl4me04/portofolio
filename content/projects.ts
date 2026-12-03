export type Project = {
  title: string;
  year: string;
  role: string;
  /** One line on what was shipped and what I owned, shown on the card. */
  highlight: string;
  status: "live" | "archived" | "in progress";
  problem: string;
  build: string;
  hardPart: string;
  wouldChange?: string;
  tags: string[];
  links: {
    demo?: string;
    appStore?: string;
    repo?: string;
  };
  image?: string;
  imageAlt?: string;
};

export const projects: Project[] = [
  {
    title: "Nitent",
    year: "2026",
    role: "Team of 6 - Tech Lead & iOS Developer, focused on the backend",
    highlight:
      "On the App Store. Tech lead for a team of six, owning the Firebase backend, data model and SwiftData sync.",
    status: "in progress",
    problem:
      "Content creators need a steady stream of posts that earn engagement, yet most carry the whole process alone, from ideation through to production. Ideation is where they get stuck most often.",
    build:
      "Nitent is a content research and brainstorming app for creators. It gathers the content that inspires them in one place, analyses what makes each piece work, and helps them shape those insights into briefs for their own video ideas.",
    hardPart:
      "Backend development was new to me, so leading the team while learning it meant picking up data modelling, sync and cloud services quickly enough to make sound decisions for everyone else.",
    tags: ["Swift", "SwiftUI", "UIKit", "Firebase", "SwiftData"],
    links: {
      appStore: "https://apps.apple.com/id/app/nitent/id6827413965",
    },
    image: "/Nitent.webp",
    imageAlt:
      "Nitent's landing page: an iPhone showing saved inspiration boards, surrounded by saved videos tagged Reference and Hook.",
  },
  {
    title: "Martian",
    year: "2026",
    role: "Team of 6 - Working on AR Robot Placed & Assembly Part Features",
    highlight:
      "On the App Store. Built the AR robot placement and part-assembly features in a team of six.",
    status: "live",
    problem:
      "Students need more interactive ways to learn beyond reading textbooks or watching videos. At the same time, color sensors are relatively unfamiliar despite being used in many technologies people encounter every day, such as automatic sorting systems, manufacturing machines, and robotics.",
    build:
      "Martian is an AR-based learning application that uses a game-based approach to help children explore and understand color sensors, from their individual components to how they work in real-world applications.",
    hardPart:
      "Understanding how augmented reality could be meaningfully implemented in a real-world learning experience and translating those concepts into an interactive AR application.",
    tags: ["Swift", "SwiftUI", "UIKit"],
    links: {
      appStore: "https://apps.apple.com/id/app/martian-ar/id6802488875",
      repo: "https://github.com/fl4me04/Martian",
    },
    image: "/Martian.png",
    imageAlt: "The Martian's keynote.",
  },
  {
    title: "Scouters",
    year: "2026",
    role: "Team of 6 - Working on Live Location Tracking",
    highlight:
      "Built live location tracking, synced in real time between parent and child devices, in a team of six.",
    status: "archived",
    problem:
      "Parents want to give their children the freedom to explore and become independent, but that freedom often comes with uncertainty about their safety and well-being. Scouters addresses this gap by helping parents stay informed and connected without taking away their child’s independence.",
    build:
      "Scouters is a child safety and location awareness app that helps parents stay connected with their children through location tracking, meeting points, quick check-ins with Nudge, geofencing, and contextual safety insights. It is designed to provide greater peace of mind for parents while giving children the freedom to explore independently.",
    hardPart:
      "Understanding how location tracking works within Apple’s ecosystem and synchronizing real-time location data reliably across multiple devices.",
    tags: ["Swift", "SwiftUI", "UIKit", "Firebase"],
    links: { repo: "https://github.com/storyofhis/challenge-4" },
    image: "/Scouters.png",
    imageAlt:
      "The Scouters app showing live location track from the child, to parents.",
  },
];
