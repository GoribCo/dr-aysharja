# Shared application code

Import the specific module you need. There is no root barrel export, so browser code cannot accidentally pull in filesystem loaders.

| Folder | Responsibility |
| --- | --- |
| `appearance/` | Loads speciality colors, icons and labels; validates colors and contrast |
| `content/` | Finds the current doctor and merges shared, speciality and doctor Markdown |
| `doctor/` | Names, chambers, booking actions, body map positions |
| `i18n/` | Interface translations and language options |
| `navigation/` | Menu definitions and active-route matching |
| `site/` | Public deployment URL and asset base path |

## Content loading

- `content/sources.ts` picks the doctor (`DOCTOR`, else `defaultDoctor`) and merges layers field by field. The last non-empty body wins.
- `content/editable.ts` reads and validates doctor details. Errors name the file and field.
- `content/loaders.ts` assembles pages. `loadDoctorContentByLanguage()` supplies the language provider at build time; client components use `useContentLanguage()`.
- `content/templates.ts` resolves `{{placeholders}}` without reading files.

The portrait lives beside the doctor's content and is exported through `src/app/media/[file]/route.ts`, so other doctors' photos are never published.

Shared types live in `types.ts`; component props stay in their component files. Tests live beside the code in `*.test.ts` and run with `npx tsx --test <file>`.

## Colors

Every color derives from `--site-brand` and `--site-accent`, set on `<html>` by the root layout and `SpecialityProvider`. Change them in `speciality.md` or a doctor's `site.md`, not in components.

`NEXT_PUBLIC_SITE_URL` overrides the doctor's `url`. `NEXT_PUBLIC_BASE_PATH` sets the subfolder for routing, assets and saved preferences.
