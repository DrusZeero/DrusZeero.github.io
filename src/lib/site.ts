import { existsSync } from "node:fs";
import { join } from "node:path";
import { SITE } from "@consts";

/** True once the resume PDF has been added to public/. Checked at build time. */
export const hasResumePdf = existsSync(join(process.cwd(), "public", SITE.CV_PATH));

/** Where "Resume" buttons point: the PDF if it exists, otherwise the resume page. */
export const resumeHref = hasResumePdf ? SITE.CV_PATH : "/cv";

/** Stable small hash, used to vary generated cover art per project. */
export function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
