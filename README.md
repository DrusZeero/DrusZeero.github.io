# Portfolio

Personal portfolio of Pedro Bandeira, AI engineer (computer vision, biomedical AI, AI agents).
Built with [Astro](https://astro.build) on top of the [Astro Nano](https://github.com/markhorn-dev/astro-nano) template (MIT).

## Structure

| Page | Source |
| --- | --- |
| Home | `src/pages/index.astro` |
| About | `src/pages/about.astro` |
| CV (page + PDF download) | `src/pages/cv.astro`, PDF in `public/cv/` |
| All projects | `src/pages/projects/index.astro` |
| One section per area | `src/pages/[category].astro` → `/computer-vision`, `/biomedical`, `/agents`, `/academic` |
| One page per project | `src/pages/projects/[...slug].astro` |

Site settings, sections and social links: `src/consts.ts`.
Work experience: `src/content/work/*.md`.

## Adding a project

Projects are folders, one per section:

```
src/content/projects/
  computer-vision/<project>/index.md
  biomedical/<project>/index.md
  agents/<project>/index.md
  academic/<project>/index.md
```

Copy `src/content/projects/_template.md` into a new folder and fill in the case study:
problem, approach, results, what went wrong. Images go next to `index.md`.
`status: planned | in-progress | done` shows on the cards; `featured: true` puts it on the home page.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check + static build into dist/
```

## Before going public (v1 checklist)

- [ ] `public/cv/Pedro_Bandeira_CV.pdf` (the download link points here)
- [ ] Email and LinkedIn in `src/consts.ts`
- [ ] Real MCTech dates in `src/content/work/mctech.md`
- [ ] Degree details in `src/pages/cv.astro`
- [ ] At least 2 finished case studies (MCTech inspection, dissertation)
- [ ] Photo for the About page (optional)
- [ ] Favicon in `public/`
- [ ] Rename repo to `DrusZeero.github.io`, make it public, enable Pages (Source: GitHub Actions) and add the push trigger in `.github/workflows/deploy.yml`
