# Start here: update a website

| Folder | What is inside | Who sees a change |
| --- | --- | --- |
| `doctors/<name>/` | One doctor's details, photo, chamber, phone numbers and records | That doctor only |
| `specialities/<speciality>/` | Services, home page wording and colors for a speciality | Every doctor of that speciality |
| `shared/` | Page headings, visit steps, FAQ, privacy, terms and help | Every doctor |
| `settings.md` | The website built by default, and the website maker's details | Every doctor |

**Doctors and practice staff only need `doctors/<name>/`.**

| To change | Edit |
| --- | --- |
| Phone, email, WhatsApp, map, highlighted chamber days | `contact.md` (once for all languages) |
| Name, title, biography, qualifications | `en/profile.md` and `bn/profile.md` |
| Chamber name, address, days and hours in words | `en/chamber.md` and `bn/chamber.md` |
| Photo | Replace `photo.jpg` (`.png` and `.webp` also work; keep only one) |
| Page design and colors | `design` and `theme` in `site.md` |
| Experience, awards, memberships, publications | The file with that name in `en/` and `bn/` |
| Patient reviews | `en/reviews.md` and `bn/reviews.md`; only real reviews, with permission |

If the chamber day changes, update both `visitingDays` in `contact.md` and the words in each `chamber.md`.

Add `visible: false` between the `---` lines of a page to hide it. Keep field names, indentation and `---` lines unchanged, put phone numbers in quotes, and leave `{{doctorName}}` and similar placeholders as they are. Translations are not automatic.

## Change something for one doctor only

The website reads `shared`, then the speciality, then the doctor. The last one that has a value wins, field by field. Create a file with the same path in the doctor's folder, containing only what differs:

- `doctors/<name>/en/home.md` with `heroDescription: ...` changes only that sentence.
- `doctors/<name>/en/services/fracture-care.md` with `title: ...` renames one service.
- The same service file with `visible: false` removes that service for this doctor.
- A new file in `doctors/<name>/en/services/` adds a service.

Saving a file does not update the live website. It has to be built and published.

বাংলা: নিয়মিত তথ্য পরিবর্তনের জন্য `doctors/` ফোল্ডারে ডাক্তারের নামের ফোল্ডার খুলুন। ফোন নম্বর `contact.md` ফাইলে একবার পরিবর্তন করলেই হবে। বাংলা তথ্য `bn/` এবং ইংরেজি তথ্য `en/` ফোল্ডারে আছে।
