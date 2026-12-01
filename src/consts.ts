import type { Site, Metadata, Socials, Category } from "@types";

// TODO(Pedro): fill in EMAIL and the LinkedIn URL before going public.
export const SITE: Site = {
  NAME: "Pedro Bandeira",
  ROLE: "AI Engineer · Computer Vision",
  EMAIL: "",
  CV_PATH: "/cv/Pedro_Bandeira_CV.pdf",
  // Work-in-progress mode: tells search engines not to index the site. Set to false for v1.
  NOINDEX: true,
  NUM_WORKS_ON_HOMEPAGE: 2,
  NUM_PROJECTS_ON_HOMEPAGE: 4,
};

export const HOME: Metadata = {
  TITLE: "Home",
  DESCRIPTION:
    "Pedro Bandeira, AI engineer building computer vision systems for industry and biomedical engineering, and the agent systems around them.",
};

export const ABOUT: Metadata = {
  TITLE: "About",
  DESCRIPTION: "Background, focus areas and how I work.",
};

export const CV: Metadata = {
  TITLE: "CV",
  DESCRIPTION: "Experience, education and skills. Download the full CV as PDF.",
};

export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION: "Case studies: the problem, the approach, the results and what went wrong.",
};

// The project "folders". Order here = order in the navigation and on the projects page.
// Each key must match a folder name in src/content/projects/.
export const CATEGORIES: Category[] = [
  {
    SLUG: "computer-vision",
    NAV: "computer vision",
    TITLE: "Computer Vision Projects",
    DESCRIPTION:
      "Industrial computer vision: automated inspection, production lines and additive manufacturing.",
  },
  {
    SLUG: "biomedical",
    NAV: "biomedical",
    TITLE: "Biomedical Projects",
    DESCRIPTION:
      "AI for biomedical engineering: medical imaging, pose and biomechanics, and biomedical signals.",
  },
  {
    SLUG: "agents",
    NAV: "agents",
    TITLE: "AI Agents",
    DESCRIPTION:
      "Multi-agent systems and autonomous loops that generate data, train and evaluate models.",
  },
  {
    SLUG: "academic",
    NAV: "academic",
    TITLE: "Academic Projects",
    DESCRIPTION: "University and research projects that do not fit the other sections.",
  },
];

export const SOCIALS: Socials = [
  {
    NAME: "github",
    HREF: "https://github.com/DrusZeero",
  },
  {
    NAME: "linkedin",
    HREF: "", // TODO(Pedro): https://www.linkedin.com/in/<your-handle>
  },
];
