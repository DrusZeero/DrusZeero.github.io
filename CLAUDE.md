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
- Keep it simple: no new frameworks, no CMS. Visual changes go in Tailwind classes and `src/styles/global.css`.

## Rules
- Never invent results, metrics, dates or employers. Leave a `TODO(Pedro)` instead.
- Don't publish confidential material from employers (MCTech, BBE): no client names or internal images without Pedro's OK.
- `npm run build` must pass (runs `astro check`) before committing.

## Open TODOs
See "Before going public" in README.md.
