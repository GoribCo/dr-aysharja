# Add a website for another doctor

All doctors share this one project. A new doctor adds a small folder of content; no code is copied.

```bash
npm run create:doctor -- dr-morgan --name "Dr. Alex Morgan" --speciality dental --languages en,bn
```

This creates only `contents/doctors/dr-morgan/`. `--languages` defaults to `en`. Speciality keys are the folder names in `contents/specialities/`: `orthopaedic`, `medicine`, `dental`, `gynaecology`, `cardiology`, `ent`, `ophthalmology`, `surgery`, `other`.

## Fill in

1. `contact.md`: phone, email, WhatsApp, chamber days and map.
2. `en/profile.md` and `en/chamber.md`, and the same for other languages.
3. The portrait, as `photo.jpg` in the doctor's folder. A generic drawing shows until then.
4. `site.md`: the public web address (`url`) before publishing.

Awards, memberships, publications and experience pages appear only once their file exists. Copy the shape from `contents/doctors/dr-aysharja/en/`.

## Preview

```bash
DOCTOR=dr-morgan ./run.sh
```

Without `DOCTOR`, `defaultDoctor` in `contents/settings.md` is used.

## What the doctor gets from the speciality

`contents/specialities/<speciality>/speciality.md` sets the colors (`brand`, `accent`), the icon, translated labels and `problemFinder`: `body-map` or `list`.

Orthopaedic is complete: nine services, wording and the body map in English and Bangla. Other specialities have colors and labels but no services yet. Write them once in `contents/specialities/<speciality>/en/services/<service>.md`, and every later doctor of that speciality reuses them:

```markdown
---
title: Fillings and root canal treatment
shortDescription: Repairing decayed or broken teeth.
problem: Cavities
order: 2
---

- What the visit covers.
```

`problem` is the patient's word for it on the home page. With a body map, `bodyPoint` places it: `shoulder`, `spine`, `wrist`, `hip`, `knee` or `ankle`. One service per point; others are listed below the figure.

For a signboard, choose a dark `brand` and a strong `accent`: the board is a pale tint of `brand`, and the phone button uses `accent`.

Any field can be changed for one doctor; see [the content guide](../contents/README.md). For different colors, add this to the doctor's `site.md`:

```yaml
theme:
  brand: '#123a5c'
  accent: '#8a1f4b'
```

Colors too light for white button text stop the build with a message.

## Design

All templates show the same content files. Which one a doctor gets:

1. **Fixed for one doctor:** `design: signboard` in the doctor's `site.md`, or `--design signboard` when creating the doctor. This always wins.
2. **Default for everyone else:** `defaultDesign` in `contents/settings.md`.

| Value | Home page |
| --- | --- |
| `classic` | Large photo, chamber band, body map or problem list, introduction and visit steps |
| `signboard` | A framed board with the name, a large phone number and the photo, then the week and a problem list |
| `dynamic` | The next template each time a page is loaded or refreshed. Following links inside the site keeps the same one |

A template changes the layout of the whole site, not only its colors:

| Part | `classic` | `signboard` |
| --- | --- | --- |
| Menu | Name on the left, links and an Appointment button on the right | Links on the left, no name |
| Inner pages | Full-width title band, details in lines | The doctor's board stays on the left, details in panels on the right |
| Services | One per line | Two panels across |
| Phone tab bar | Full width with a raised round call button | Floating, with the call button as a filled tab |
| Footer (desktop) | Dark, left and right | Pale and centered |

On phones and tablets every template works like an app: a bar on top with the page title and a back button, a tab bar with icons, and sheets that slide up. Visitors can also add the site to their home screen, where it opens without the browser's address bar. The icon is made from the doctor's `brand` color; set `branding.icon` in `site.md` to use another image. iPhones need a PNG, so avoid SVG there.

The site has to be built and published again after a change.

The signboard also uses `plainRole` (the speciality in everyday words) and `bringNote` from `home.md`, and `complaint` from each service, such as `Knee pain`. Without `complaint` it shows `problem`.

## Languages

A language appears when the doctor has both `profile.md` and `chamber.md` in it. English and Bangla shared wording is complete; Hindi has only resource pages.

## Publish

```bash
DOCTOR=dr-morgan NEXT_PUBLIC_SITE_URL=https://example.com/dr-morgan NEXT_PUBLIC_BASE_PATH=/dr-morgan npm run build
```

Publish the `out/` folder. Omit `NEXT_PUBLIC_BASE_PATH` for an address without a subfolder. The output contains only the chosen doctor.

This repository's GitHub workflow publishes one doctor: the repository variable `DOCTOR` if set, otherwise `defaultDoctor`. One GitHub repository has one Pages address, so each further doctor needs their own hosting address.

Before publishing, check the name, qualifications, phone links, map, days, privacy and terms with the doctor. The layout shows one chamber.
