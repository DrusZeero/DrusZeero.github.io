export type Site = {
  NAME: string;
  ROLE: string;
  EMAIL: string;
  CV_PATH: string;
  NOINDEX: boolean;
  NUM_WORKS_ON_HOMEPAGE: number;
  NUM_PROJECTS_ON_HOMEPAGE: number;
};

export type Metadata = {
  TITLE: string;
  DESCRIPTION: string;
};

export type Socials = {
  NAME: string;
  HREF: string;
}[];

export type Category = {
  SLUG: "computer-vision" | "biomedical" | "agents" | "academic";
  NAV: string;
  TITLE: string;
  DESCRIPTION: string;
};
