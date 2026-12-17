# Lantern website

The project site for **Lantern: A Minimalist Robotic Object Platform** (HRI '26), live at
https://intuitivecomputing.github.io/Lantern-robot/. It shares its design with the
[M site](https://intuitivecomputing.github.io/M-robot/) as the second "volume" of an open robot collective.

```bash
npm install
npm run dev          # http://localhost:5174
npm run build        # dist/, served from /
npm run build:pages  # dist/, served from /Lantern-robot/ as on GitHub Pages
```

## Deployment

Every push to `main` runs `.github/workflows/pages.yml`, which typechecks, runs `scripts/build-pages.sh`, and
publishes `dist/` to GitHub Pages. GitHub Pages has no rewrites, so the script copies the page to each route
(`build-guide.html`, `bill-of-materials.html`) and to `404.html`.

## Layout

- `src/app/data/` holds every fact the pages show: paper metadata and links (`project.ts`), the bill of
  materials (`billOfMaterials.ts`, from `public/downloads/lantern-bom.xlsx`), the build guide's sections, and
  the collective's robot list (`collective.ts`).
- `src/styles/theme.css`, `src/app/components/layout.tsx`, and `src/app/routes.ts` are copied from the M site
  and should stay identical to it until the collective's design system is a shared package.
- `public/images/build-guide/` is the build guide PDF, one WebP per page.

Values still to confirm are marked `TODO(release)` in `src/app/data/project.ts`.

The HRI '26 paper cites https://lantern-website-iota.vercel.app/, so that address must keep working (or
redirect here).

## Variants

A variant keeps Lantern's breathing mechanism and rebuilds the rest around one purpose. Each has its own paper,
guide, and files, and lives on this site under its own path rather than as a volume of the open robot collective.
The collective bar shows it as `vol. 02 · lantern / <variant>`.

- **Dofu** (`/dofu`, `/dofu/build-guide`), the mindfulness robot from *Robots as Mindfulness Anchors* (HRI '27).
  Its facts are in `src/app/data/dofu.ts` and `dofuBuildGuide.ts`, its pages in `src/app/dofu/`, and its files in
  `public/dofu/`. The files come from the paper's supplementary folder (https://tinyurl.com/4ypnx4jk), except the
  build guide, which is exported from `Dofu Robot Build Guide.pptx`. The code (315 MB) and the demo video stay on
  Google Drive.

`GuideReader.tsx` and `Appendix.tsx` are shared by Lantern's pages and the variants'.
