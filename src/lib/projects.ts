import { getCollection, type CollectionEntry } from "astro:content";
import { CATEGORIES } from "@consts";
import type { Category } from "@types";

export type Project = CollectionEntry<"projects">;

export function categoryOf(project: Project): Category {
  const folder = project.slug.split("/")[0];
  const category = CATEGORIES.find((c) => c.SLUG === folder);
  if (!category) {
    throw new Error(
      `Project "${project.slug}" is not inside a known category folder (${CATEGORIES.map((c) => c.SLUG).join(", ")}).`,
    );
  }
  return category;
}

export async function getProjects(): Promise<Project[]> {
  return (await getCollection("projects"))
    .filter((p) => !p.data.draft)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const STATUS_LABEL: Record<Project["data"]["status"], string> = {
  planned: "planned",
  "in-progress": "in progress",
  done: "",
};
