export const me = {
  name: "Shem Josh Lowell",
  role: "iOS Developer",

  metaDescription:
    "Shem Josh Lowell — iOS Developer at the Apple Developer Academy @ BINUS, with a background in full-stack web and desktop engineering.",

  location: {
    city: "Tangerang",
    country: "Indonesia",
    timeZone: "Asia/Jakarta",
  },

  email: "shem04josh@gmail.com",

  // Path to a CV PDF placed in /public, e.g. "/Shem-Josh-Lowell-CV.pdf".
  // While it is null the "Download CV" button stays hidden.
  resume: "/Shem-Josh-Lowell-CV.pdf" as string | null,

  avatar: "/Profile.jpeg",
  avatarAlt: "Shem Josh Lowell",

  socials: {
    github: "https://github.com/fl4me04",
    linkedin: "https://id.linkedin.com/in/shemjl",
    instagram: "https://www.instagram.com/shemjl_/?hl=en",
  },

  /* --- Hero -------------------------------------------------------- */
  hook: "I build iOS applications, drawing on a background in full-stack web and desktop engineering.",

  hookSub:
    "Combining iOS development expertise with a full-stack engineering background to build scalable, intuitive, and impactful digital products.",

  /* --- About ------------------------------------------------------- */
  about: [
    "My journey into software began with building my first applications and seeing an idea turn into something that actually worked. What started with web and desktop development gradually grew into a broader interest in software engineering, eventually leading me to focus on building intuitive and meaningful experiences for iOS.",
    "I am currently an iOS Developer at the Apple Developer Academy @ BINUS in Tangerang, where I design and build applications for Apple platforms alongside a cohort of developers, designers and product thinkers.",
    "I’m currently focused on deepening my understanding of iOS architecture and writing software that remains clean, scalable, and maintainable as products grow.",
  ],

  stack: {
    "Currently working in": ["Swift", "SwiftUI", "UIKit", "Xcode"],
    "Core experience": ["Java", "Laravel / PHP", "TypeScript", "MySQL"],
    Proficient: ["React", "Next.js", "Tailwind CSS", "Python"],
    Familiar: ["Go", "C / C++", "React Native", "Firebase"],
  },

  // A dated list is the clearest signal that a site is maintained.
  now: {
    updated: "December 2026",
    items: [
      "Leading a team of six as Tech Lead on Nitent, a content research and brainstorming app for creators.",
      "Learning backend development hands-on: data modelling, sync and cloud services with Firebase and SwiftData.",
      "Building iOS apps in Swift, SwiftUI and UIKit at the Apple Developer Academy @ BINUS.",
      "Using AI professionally to speed up workflows, solve problems and build better solutions.",
    ],
  },
} as const;
