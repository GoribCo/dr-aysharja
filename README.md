# RxProfile

A multilingual doctor profile website built with Next.js, React and Tailwind CSS. Doctor information and resource pages live in Markdown; the site exports static files with no database.

## Reuse for another doctor

All doctors share this project. `npm run create:doctor -- dr-morgan --name "Dr. Alex Morgan" --speciality dental` adds a small content folder, and `DOCTOR=dr-morgan ./run.sh` previews it. See [the new-doctor guide](docs/new-doctor.md).

## Development

```bash
npm install
npm run dev
```

Or run `./run.sh` to install dependencies when needed and start on port 3010. Use `PORT=3000 ./run.sh` to override that port.

## Project structure

```text
src/
  app/                 Pages and page-specific client components
  components/          Shared UI, navigation and preference providers
  lib/
    appearance/        Speciality themes and labels
    content/           Markdown loaders and templates
    doctor/            Names, chambers and appointment helpers
    i18n/              Interface translations
    navigation/        Menu definitions and route matching
    site/              Deployment URL and base path
    types.ts           Shared application types
contents/
  README.md            Start here: editing guide
  settings.md          Default doctor and website maker
  shared/              Wording used by every doctor
  specialities/        Services, wording and colors per speciality
  doctors/             One folder per doctor: details, photo, records
public/                Static assets and service worker
```

See [the library guide](src/lib/README.md) for module boundaries and function naming, and [doctor name templates](docs/doctor-name.md) for reusable identity placeholders.

## Editing content

Start with [the content editing guide](contents/README.md). Values are read from `shared`, then the speciality, then the doctor; the last one wins.

[The content audit](docs/content-audit.md) lists existing placeholders and facts that need confirmation.

The language selector enables languages with both `profile.md` and `chamber.md` in the doctor's folder. Hindi resource files alone do not enable Hindi across the website. Interface labels live in `src/lib/i18n/translations.ts`.

Rebuild after changing content to update the static export.

## Deployment

Set `NEXT_PUBLIC_SITE_URL` to the full public website URL and `NEXT_PUBLIC_BASE_PATH` to the deployment subdirectory (or leave it empty for a domain root). The public URL defaults to `url` in the doctor's `site.md`; the base path is also read by `next.config.ts`.

```bash
npm run build
```

Deploy the generated `out/` directory to a static host. The GitHub Actions workflow supplies the GitHub Pages URL and base path during its build.

The displayed application version comes from `package.json`.
