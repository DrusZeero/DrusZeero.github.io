# CLAUDE.md

Personal portfolio of Pedro Bandeira (AI engineer: computer vision, biomedical AI, AI agents).
Audience: recruiters and engineers at foreign companies hiring remotely. All site content is in English.

## Decisions already made (2026-11-30)
- Base: Astro Nano template (Astro + Tailwind + MDX), static site on GitHub Pages.
  Chosen over al-folio/Hugo Blox because those read as "academic researcher"; this site must read as an engineer who ships systems.
- Sections (order matters): computer-vision, biomedical, agents, academic. Defined in `src/consts.ts` (CATEGORIES).
- Projects are folders: `src/content/projects/<section>/<project>/index.md`. Use `src/content/projects/_template.md`.
- Every project is a case study: Problem, Approach, Results, What went wrong, What I'd do next.
- Repo `DrusZeero.github.io`, published on GitHub Pages from `main` via `.github/workflows/deploy.yml`.
- Until v1, the site is public but in work-in-progress mode: `SITE.NOINDEX = true` in `src/consts.ts` (noindex meta + robots Disallow). Set it to false for the v1 launch.
- Placeholder work dates are hidden with `hideDates: true` in `src/content/work/*.md`.
- Visual identity (2026-12-01): light pages only, one cobalt accent (#2f4bff) plus a signal-orange "annotation" colour (#ff5a36) for computer-vision marks (bounding boxes, keypoints, confidence labels). Fonts: Barlow Condensed (display, uppercase), Inter (body), JetBrains Mono (detection labels only). Inspired by a card-based portfolio prompt Pedro liked, made personal through the CV-annotation idea.
- All design tokens are CSS variables at the top of `src/styles/global.css`; component styles live there too (plain CSS classes, not Tailwind utilities). Tailwind is kept only for the `prose` typography in case studies.
- Content that changes often (hero text, spec strip, sections, toolkit, about labels, timeline, socials) lives in `src/consts.ts`. Pages read from it.
- Empty sections show placeholder "Coming soon" cards; they disappear automatically once a section has a project.
- Resume buttons download `public/cv/Pedro_Bandeira_CV.pdf` if it exists, else link to `/cv` (checked at build time).
- Keep it simple: no new frameworks, no CMS.

## Rules
- Never invent results, metrics, dates or employers. Leave a `TODO(Pedro)` instead.
- Don't publish confidential material from employers (MCTech, BBE): no client names or internal images without Pedro's OK.
- `npm run build` must pass (runs `astro check`) before committing.

## Open TODOs
See "Before going public" in README.md.
