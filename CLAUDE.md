# RxProfile — Project Knowledge

## What This Is

A mobile-first website for doctors. One project serves many doctors: shared code and wording, plus a small content folder per doctor. No database; all content is Markdown, exported as a static site for GitHub Pages.

## Tech Stack

- **Next.js 16**, App Router, `output: 'export'`, `trailingSlash: true`
- **React 19**, TypeScript
- **Tailwind CSS v4**: `@import "tailwindcss"` in `globals.css`, not `@tailwind`
- **gray-matter**, **react-markdown + remark-gfm**

Dark mode uses the `.dark` class on `<html>`. `globals.css` must keep `@variant dark (&:is(.dark *));`, or `dark:` classes are ignored.

## Content layers

`contents/shared` → `contents/specialities/<key>` → `contents/doctors/<slug>`, merged field by field; the last value wins. `visible: false` hides a page or service. `src/lib/content/sources.ts` does the merging.

The doctor is `DOCTOR` from the environment, else `defaultDoctor` in `contents/settings.md`. A build contains one doctor.

- Never put doctor-specific facts in components, `shared` or `specialities`.
- Never invent qualifications, awards or patient reviews.
- Guides: `contents/README.md` (editing), `docs/new-doctor.md` (adding a doctor), `src/lib/README.md` (code).

## Design rules

- All colors derive from `--site-brand` and `--site-accent`. No hard-coded colors in components.
- Two designs, `classic` and `signboard`. `design` in a doctor's `site.md` is fixed; otherwise `defaultDesign` in `contents/settings.md` applies, which may be `dynamic` (the browser rotates designs per page load). The list is in `src/lib/appearance/designs.ts`. A design changes the layout of every page, not only the home page (`SignAside.tsx` is the signboard's side board). Signboard styles live in `src/app/signboard.css` under `[data-design="signboard"]`, with its home page in `SignboardHome.tsx`. Check both after shared style changes.
- Below 1024px every design is an app shell (`src/app/mobile-app.css`, cascade layer `app`, which wins over the other styles): app bar in `SiteHeader`, tab bar and "More" sheet in `MobileBar`, shared `Sheet.tsx`, no footer. New pages need an icon in `Icons.tsx`.
- Component classes live in `src/app/globals.css`. Use `rem`: the font-size setting changes the root size.
- Fonts: Anek Bangla (classic), Baloo Da 2 (signboard); each covers Bengali and Latin.
- On the classic design, orthopaedic home pages use the body map; other specialities use the problem list (`problemFinder` in `speciality.md`).
- Interface text goes in `src/lib/i18n/translations.ts`, in en, bn and hi.

## Commands

```bash
./run.sh                    # port 3010; DOCTOR=dr-name ./run.sh for another doctor
npm run build               # static files in out/
npx tsx --test <file>       # tests sit beside the code as *.test.ts
npm run create:doctor -- dr-name --name "Dr. Name" --speciality dental
```

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
