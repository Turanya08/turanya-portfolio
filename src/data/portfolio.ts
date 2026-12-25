export interface AchievementItem {
  id: string;
  title: string;
  date: string;
  category:
    | "Award"
    | "Certificate"
    | "Competition"
    | "Academic"
    | "Participation"
    | "Leadership"
    | "Project Photo";
  description: string;
  image: string;
  certificateUrl?: string;
  issuer?: string;
  meta?: string;
  medals?: {
    award: string;
    label: string;
    tier: "gold" | "bronze";
  }[];
  gallery?: {
    src: string;
    caption: string;
  }[];
  placeholder: boolean;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  image: string;
  liveUrl: string;
  sourceUrl: string;
  accent: string;
  status: string;
  placeholder: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  icon: "code" | "globe" | "sparkles" | "cpu" | "compass";
  items: {
    name: string;
    note?: string;
  }[];
}

export interface IDEFile {
  id: string;
  name: string;
  folder: string;
  language: "typescript" | "json" | "markdown" | "css";
  code: string;
}

/**
 * ============================================================
 *  TURANYA — SINGLE SOURCE OF TRUTH
 *  Edit the fields below to personalize your entire portfolio.
 *  No personal details, awards, or proficiency levels are invented.
 * ============================================================
 */
export const PROFILE = {
  brand: "TURANYA",
  displayName: "Turanya",
  tagline: "Student | Developer | Creative Thinker | Google Student Ambassador 2026",
  location: "Newton School of Technology, Rishihood University",
  status: "Open to collaborations & technology discussions",
  email: "",
  github: "https://github.com/Turanya08",
  linkedin: "https://www.linkedin.com/in/turanya08/",
  twitter: "",
  instagram: "",
  resumeUrl: "#contact",
  heroHeadline: "Designing digital worlds that feel alive.",
  heroSubcopy:
    "B.Tech Computer Science & AI student building interactive web experiences, experimenting with creative ideas, and learning through real-world collaboration.",
};

export const ABOUT = {
  introduction:
    "I'm a B.Tech student specialising in Computer Science and Artificial Intelligence at Newton School of Technology, Rishihood University. I enjoy exploring technology, building digital experiences, experimenting with creative ideas and learning through real-world collaboration.\n\nI'm particularly interested in AI, software development, frontend engineering and interactive design. I believe in learning by building, experimenting and turning ideas into meaningful projects.",
  academicBackground: [
    {
      period: "Current",
      title: "B.Tech — Computer Science and Artificial Intelligence",
      institution: "Newton School of Technology, Rishihood University",
      details:
        "Focus areas: Computer Science, Artificial Intelligence and software development.",
    },
  ],
  interests: [
    "Artificial Intelligence",
    "Creative Coding",
    "Frontend Development",
    "3D Web Experiences",
    "UI/UX Design",
    "Technology and Innovation",
    "Hackathons and Collaboration",
  ],
  leadership: {
    title: "Google Student Ambassador 2026",
    organization: "Google Gemini Program",
    points: [
      "Selected for the Google Student Ambassador Program 2026.",
      "Part of a nationwide community of student leaders, innovators and changemakers.",
      "Representing Google Gemini on campus.",
      "Interested in promoting AI awareness, technology and student collaboration.",
    ],
    gallery: [
      {
        src: "/achievements/gsa-announcement-post.png",
        caption: "Google Student Ambassador 2026 announcement post",
      },
      {
        src: "/achievements/gsa-welcome-email-redacted.png",
        caption: "Google Student Ambassador 2026 welcome email (private GID redacted)",
      },
      {
        src: "/achievements/campus-community-collage.webp",
        caption: "Campus community & collaborative student sessions",
      },
    ],
  },
  hackathon: {
    title: "FORK IT Hackathon 2026 — Team Blaze",
    event: "ESYA'26 · IIIT Delhi",
    format: "24-hour hackathon",
    points: [
      "Participated in a 24-hour hackathon at ESYA'26, IIIT Delhi.",
      "Team: Blaze.",
      "Focused on teamwork, rapid coding, problem-solving and real-world collaboration.",
    ],
    gallery: [
      {
        src: "/achievements/fork-it-hackathon-2026.webp",
        caption: "FORK IT Hackathon 2026 — badge, auditorium & coding setup",
      },
      {
        src: "/achievements/iiitd-team-campus.webp",
        caption: "Team Blaze at IIIT Delhi campus",
      },
      {
        src: "/achievements/esya-iiitd-photo.webp",
        caption: "ESYA'26 event moment at IIIT Delhi",
      },
    ],
  },
  technicalJourney: [
    {
      phase: "01",
      label: "Exploring Technology",
      text: "Building an understanding of computer science and artificial intelligence.",
    },
    {
      phase: "02",
      label: "Learning by Building",
      text: "Experimenting with code, frontend development, creative projects and collaborative challenges.",
    },
    {
      phase: "03",
      label: "Current Focus",
      text: "Exploring AI, interactive web experiences and developing practical technical skills.",
    },
  ],
  personalGoals:
    "My ambition is to build technology that makes an impact at a global scale. I aspire to earn a place among the world's leading technology companies — Apple, Microsoft and Google — where I can learn from exceptional engineers and contribute to products used by millions. Beyond the corporate world, I want to contribute to open-source initiatives, participate in Google Summer of Code (GSoC), and challenge myself in competitive programming by working towards ICPC. I want to push my technical limits, build things that matter, collaborate with brilliant minds and continuously evolve into an engineer who doesn't just follow innovation but helps create it.",
};

/**
 * ACHIEVEMENTS UNIVERSE
 * To add your real images:
 * 1. Drop image files into `public/achievements/` (e.g., `my-award.jpg`).
 * 2. Update `image: "/achievements/my-award.jpg"` below and set `placeholder: false`.
 * 3. Add `certificateUrl: "/achievements/my-cert.pdf"` (or image) to enable preview.
 */
export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach-gsa-2026",
    title: "Google Student Ambassador 2026",
    date: "2026",
    category: "Leadership",
    issuer: "Google Gemini Program",
    meta: "Selection · Campus Representation · Student Community",
    description:
      "Selected for the nationwide Google Student Ambassador Program 2026 to represent Google Gemini on campus, foster collaborative student tech communities, and promote AI awareness and innovation.",
    image: "/achievements/gsa-announcement-post.png",
    certificateUrl: "/achievements/gsa-announcement-post.png",
    gallery: [
      {
        src: "/achievements/gsa-announcement-post.png",
        caption: "Google Student Ambassador 2026 announcement post",
      },
      {
        src: "/achievements/gsa-welcome-email-redacted.png",
        caption: "Welcome email confirmation (private GID redacted)",
      },
      {
        src: "/achievements/campus-community-collage.webp",
        caption: "Campus community & collaborative student sessions",
      },
      {
        src: "/achievements/gsa-2026-card.svg",
        caption: "Google Student Ambassador 2026 emblem card",
      },
    ],
    placeholder: false,
  },
  {
    id: "ach-svd-poster",
    title: "Research Paper — How Much Randomness Is Enough?",
    date: "2026",
    category: "Academic",
    issuer: "Newton School of Technology, Rishihood University",
    meta: "Research Paper · Co-authored with Lakshay",
    description:
      "Empirical research paper studying Randomized SVD accuracy across spectral decay regimes (co-authored with Lakshay). Analyzes oversampling, power iterations, and image-compression PSNR.",
    image: "/achievements/randomized-svd-poster.webp",
    certificateUrl: "/achievements/randomized-svd-poster.webp",
    placeholder: false,
  },
  {
    id: "ach-fork-it",
    title: "FORK IT Hackathon 2026 — Team Blaze",
    date: "November 2026",
    category: "Competition",
    issuer: "ESYA'26 · IIIT Delhi",
    meta: "24-hour hackathon · Team Blaze",
    description:
      "Participated in the 24-hour FORK IT Hackathon 2026 at ESYA'26, hosted by Indraprastha Institute of Information Technology (IIIT Delhi), as part of Team Blaze. A high-energy build sprint capturing team collaboration, live coding sessions, and the campus hackathon environment.",
    image: "/achievements/fork-it-hackathon-2026.webp",
    certificateUrl: "/achievements/fork-it-hackathon-2026.webp",
    gallery: [
      {
        src: "/achievements/fork-it-hackathon-2026.webp",
        caption: "FORK IT Hackathon 2026 — badge, auditorium & live coding setup",
      },
      {
        src: "/achievements/iiitd-team-campus.webp",
        caption: "Team Blaze on campus at IIIT Delhi during ESYA'26",
      },
      {
        src: "/achievements/esya-iiitd-photo.webp",
        caption: "ESYA'26 event moment at IIIT Delhi",
      },
    ],
    placeholder: false,
  },
  {
    id: "ach-hackiiitd",
    title: "HackIIITD — ESYA'26",
    date: "2026",
    category: "Certificate",
    issuer: "IIIT Delhi (Unstop)",
    description:
      "Certificate of Participation for competing in HackIIITD at ESYA'26, representing Newton School of Technology, Rishihood University as Team Silent Build.",
    image: "/achievements/hackiiitd-esya-2026.webp",
    certificateUrl: "/achievements/hackiiitd-esya-2026.webp",
    placeholder: false,
  },
  {
    id: "ach-ideathon-iit",
    title: "Ideathon 2026",
    date: "2026",
    category: "Participation",
    issuer: "IIT Bhubaneswar (Unstop)",
    description:
      "Certificate of Participation in Ideathon 2026 organised by the Indian Institute of Technology Bhubaneswar.",
    image: "/achievements/ideathon-iit-bbsr-2026.webp",
    certificateUrl: "/achievements/ideathon-iit-bbsr-2026.webp",
    placeholder: false,
  },
  {
    id: "ach-radio-city",
    title: "Radio City 91.9 FM — Academic Excellence Trophy",
    date: "Academic Honor",
    category: "Award",
    issuer: "Radio City / Joshh Academy",
    description:
      "Awarded the Future Bright Hai trophy in recognition of dedication and contribution to the academic journey.",
    image: "/achievements/radio-city-trophy.webp",
    certificateUrl: "/achievements/radio-city-trophy.webp",
    placeholder: false,
  },
  {
    id: "ach-sof-medals",
    title: "SOF International Olympiad Medals",
    date: "2017–2024",
    category: "Academic",
    issuer: "Science Olympiad Foundation",
    description:
      "Gold Medalist — IEO (International English Olympiad)\nGold Medalist — IGKO (International General Knowledge Olympiad)\nBronze Medalist — IMO (International Mathematics Olympiad)",
    medals: [
      {
        award: "Gold Medalist",
        label: "IEO (International English Olympiad)",
        tier: "gold",
      },
      {
        award: "Gold Medalist",
        label: "IGKO (International General Knowledge Olympiad)",
        tier: "gold",
      },
      {
        award: "Bronze Medalist",
        label: "IMO (International Mathematics Olympiad)",
        tier: "bronze",
      },
    ],
    image: "/achievements/sof-olympiad-medals.webp",
    certificateUrl: "/achievements/sof-olympiad-medals.webp",
    placeholder: false,
  },
  {
    id: "ach-prefect",
    title: "Senior Wing Prefect (2023–24)",
    date: "2023–24",
    category: "Leadership",
    issuer: "The Millennium School",
    description:
      "Served as Senior Wing Prefect, supporting student leadership, school culture, and campus coordination.",
    image: "/achievements/prefect-badge-2023.webp",
    certificateUrl: "/achievements/prefect-badge-2023.webp",
    placeholder: false,
  },
  {
    id: "ach-helpage",
    title: "Certificate of Social Service — Blood Donation Camp",
    date: "August 2024",
    category: "Certificate",
    issuer: "Helpage Orphans",
    description:
      "Recognized for supporting the organization and donor awareness efforts of the 15th Helpage Orphans Blood Donation Camp under Project Raktline on Independence Day 2024.",
    image: "/achievements/helpage-social-service.webp",
    certificateUrl: "/achievements/helpage-social-service.webp",
    placeholder: false,
  },
  {
    id: "ach-inner-wheel",
    title: "Certificate of Appreciation — Community Service",
    date: "2024–25",
    category: "Certificate",
    issuer: "Inner Wheel Club Panipat Midtown",
    description:
      "Awarded for active participation towards the betterment of society under the Heartbeat of Humanity initiative.",
    image: "/achievements/inner-wheel-appreciation.webp",
    certificateUrl: "/achievements/inner-wheel-appreciation.webp",
    placeholder: false,
  },
  {
    id: "ach-singing-2018",
    title: "District Level Singing Competition — 3rd Prize",
    date: "2018",
    category: "Award",
    issuer: "District Child Welfare Council, Panipat",
    description:
      "Secured Third Prize in the District-Level Singing Competition, organised by the District Child Welfare Council, Panipat, in 2018.",
    image: "/achievements/singing-competition-2018-trophy.jpg",
    certificateUrl: "/achievements/singing-competition-2018-trophy.jpg",
    placeholder: false,
  },
];

export const ACHIEVEMENT_CATEGORIES = [
  "All",
  "Award",
  "Certificate",
  "Competition",
  "Academic",
  "Participation",
  "Leadership",
  "Project Photo",
] as const;

/**
 * PROJECT SHOWCASE
 * Sample placeholders only — replace with your actual projects and screenshots.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "proj-trail-plate",
    index: "01",
    title: "Trail-Plate",
    tagline: "Smart Meal Planner for Travellers",
    description:
      "Trail-Plate is a responsive meal-planning web application built for travellers who may not have access to a conventional kitchen. It helps users plan meals around their budget, available cooking equipment, nutrition preferences and weight-related limits. The platform integrates existing FlavorDB and RecipeDB APIs to provide food information and recipe suggestions, with an interface designed for both mobile and desktop devices.",
    stack: ["FlavorDB API", "RecipeDB API"],
    image: "/achievements/fork-it-hackathon-2026.webp",
    liveUrl: "",
    sourceUrl: "",
    accent: "#B8FF3B",
    status: "Hackathon Prototype",
    placeholder: false,
  },
];

/**
 * SKILLS DASHBOARD
 * Editable categories — intentionally omits invented proficiency percentages.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    subtitle:
      "Comfortable solving programming problems independently, applying logical thinking and developing problem-solving skills through code.",
    icon: "code",
    items: [{ name: "Python", note: "Strongest" }],
  },
  {
    id: "web",
    title: "Web Development",
    subtitle:
      "Exploring modern frontend development, responsive interfaces, component-based architecture and interactive web experiences.",
    icon: "globe",
    items: [
      { name: "React" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
      { name: "Framer Motion" },
    ],
  },
  {
    id: "creative",
    title: "Creative Tools & Design",
    subtitle:
      "Interested in combining creativity, visual storytelling and technology to create engaging digital experiences.",
    icon: "sparkles",
    items: [
      { name: "Three.js" },
      { name: "React Three Fiber (R3F)" },
      { name: "UI/UX Design" },
      { name: "Design Systems" },
      { name: "3D Web Experiences" },
      { name: "Creative Design" },
    ],
  },
  {
    id: "tech",
    title: "Tools & Development Environment",
    subtitle:
      "Tools and technologies used while exploring, developing and experimenting with software projects.",
    icon: "cpu",
    items: [
      { name: "VS Code" },
      { name: "Cursor" },
      { name: "Antigravity" },
      { name: "Git" },
      { name: "GitHub" },
      { name: "Node.js" },
    ],
  },
  {
    id: "interests",
    title: "Focus Areas & Interests",
    subtitle:
      "Exploring emerging technologies, learning continuously and discovering new ways to turn ideas into meaningful digital experiences.",
    icon: "compass",
    items: [
      { name: "Artificial Intelligence" },
      { name: "Machine Learning" },
      { name: "Generative AI" },
      { name: "Web Development" },
      { name: "App Development" },
      { name: "Creative Coding" },
      { name: "UI/UX Design" },
      { name: "Hackathons & Collaboration" },
      { name: "Robotics" },
      { name: "Entrepreneurship" },
      { name: "Open-source Development" },
    ],
  },
];

export const IDE_FILES: IDEFile[] = [
  {
    id: "profile",
    name: "turanya.ts",
    folder: "workspace",
    language: "typescript",
    code: `// TURANYA — Demo Profile Preview
export const developer = {
  alias: "TURANYA",
  role: ["Student", "Developer", "Creative Thinker"],
  status: "Building & exploring interactive design",

  focus: [
    "Interactive Web Experiences",
    "Creative Coding & 3D",
    "Minimal Luxury Interfaces",
  ],

  contact: "Coming soon",
} as const;`,
  },
  {
    id: "skills",
    name: "skills.json",
    folder: "workspace",
    language: "json",
    code: `{
  "languages": ["TypeScript", "JavaScript", "Python", "HTML/CSS"],
  "web": ["React", "Next.js", "Tailwind CSS", "Framer Motion", "GSAP"],
  "creative": ["Three.js", "React Three Fiber", "Figma"],
  "tooling": ["Git", "VS Code", "Node.js"]
}`,
  },
];

export const TERMINAL_COMMANDS: Record<string, string[]> = {
  help: [
    "Available commands:",
    "  about     — Overview of TURANYA",
    "  whoami    — Current demo session",
    "  skills    — Stack preview",
    "  projects  — Featured project placeholders",
    "  contact   — Contact availability",
    "  github    — Repository status",
    "  clear     — Clear terminal output",
  ],
  about: [
    "TURANYA — Student | Developer | Creative Thinker",
    "An interactive dark-luxury portfolio exploring",
    "3D web design, motion, and creative engineering.",
  ],
  whoami: [
    "guest@turanya",
    "mode: interactive demo preview",
  ],
  skills: [
    "Languages : TypeScript, JavaScript, Python, HTML/CSS",
    "Web       : React, Next.js, Tailwind CSS, Framer Motion, GSAP",
    "Creative  : Three.js, React Three Fiber, Drei, Figma",
    "Tooling   : Git, VS Code, Node.js",
  ],
  projects: [
    "01  [Sample Project One]   — Interactive Web Experience",
    "02  [Sample Project Two]   — Full-Stack Application",
    "03  [Sample Project Three] — Creative Coding & Motion",
    "04  [Sample Project Four]  — Upcoming Build / Prototype",
    "Scroll to Projects to view the showcase.",
  ],
  contact: [
    "Email    : turanya.26370@nst.rishihood.edu.in",
    "GitHub   : https://github.com/Turanya08",
    "LinkedIn : https://www.linkedin.com/in/turanya08/",
  ],
  github: [
    "Profile link will be added soon.",
  ],
};
