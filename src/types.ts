export type Site = {
  NAME: string;
  SHORT: string;
  ROLE: string;
  LOCATION: string;
  EMAIL: string;
  CV_PATH: string;
  PHOTO: string;
  NOINDEX: boolean;
};

export type Metadata = {
  TITLE: string;
  DESCRIPTION: string;
};

export type Social = {
  NAME: string;
  LABEL: string;
  HREF: string;
  ICON: string;
};

export type CategorySlug = "computer-vision" | "biomedical" | "agents" | "academic";

export type Category = {
  SLUG: CategorySlug;
  NAV: string;
  TITLE: string;
  EYEBROW: string;
  DESCRIPTION: string;
  ICON: string;
  HUE: number;
  EXAMPLES: string[];
};
