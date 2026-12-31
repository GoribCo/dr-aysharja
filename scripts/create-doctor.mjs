#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import matter from 'gray-matter'

const contents = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../contents')
const specialities = fs.readdirSync(path.join(contents, 'specialities'))
  .filter(name => fs.existsSync(path.join(contents, 'specialities', name, 'speciality.md')))
const LANGUAGES = ['en', 'bn', 'hi'].filter(lang => fs.existsSync(path.join(contents, 'shared', lang, 'profile.md')))
const DESIGNS = ['classic', 'signboard']
const usage = `Usage: npm run create:doctor -- dr-morgan --name "Dr. Alex Morgan" --speciality dental [--languages en,bn] [--design signboard]

Adds contents/doctors/dr-morgan/ with only that doctor's details. Design, pages and code stay shared.
Specialities: ${specialities.join(', ')}
Designs: ${DESIGNS.join(', ')} (when not given, the doctor follows defaultDesign in contents/settings.md)
Languages: ${LANGUAGES.join(', ')} (the first one listed is the default)`

function fail(message) {
  console.error(`${message}\n\n${usage}`)
  process.exit(1)
}

const args = process.argv.slice(2)
if (!args.length || args.includes('--help')) {
  console.log(usage)
  process.exit(args.length ? 0 : 1)
}
const slug = args.shift()
const options = {}
while (args.length) {
  const key = args.shift()
  if (!['--name', '--speciality', '--languages', '--design'].includes(key) || !args.length || args[0].startsWith('--')) fail(`Unknown or incomplete option: ${key}`)
  options[key.slice(2)] = args.shift().trim()
}
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) fail('The folder name may use only small letters, numbers and hyphens, e.g. dr-morgan.')
if (!options.name) fail('Provide the doctor name with --name.')
const speciality = options.speciality || 'other'
if (!specialities.includes(speciality)) fail(`Unknown speciality: ${speciality}`)
const { design } = options
if (design && !DESIGNS.includes(design)) fail(`Unknown design: ${design}`)
const languages = (options.languages || 'en').split(',').map(lang => lang.trim()).filter(Boolean)
if (!languages.length || !languages.every(lang => LANGUAGES.includes(lang))) fail(`Unknown language in: ${options.languages}`)
const destination = path.join(contents, 'doctors', slug)
if (fs.existsSync(destination)) fail(`contents/doctors/${slug} already exists. Nothing was changed.`)

const parts = options.name.split(/\s+/)
const salutation = /^(dr\.?|prof\.?|ডা\.?|डॉ\.?)$/i.test(parts[0]) ? parts.shift() : ''
if (!parts.length) fail('Provide a name after the salutation.')
const firstName = parts.shift()
const lastName = parts.length ? parts.pop() : ''
const middleName = parts.join(' ')
const { labels } = matter(fs.readFileSync(path.join(contents, 'specialities', speciality, 'speciality.md'), 'utf8')).data

function write(file, data) {
  const target = path.join(destination, file)
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, matter.stringify('', data))
}

write('site.md', {
  url: 'http://localhost:3000', defaultLanguage: languages[0], speciality, ...(design && { design }),
  seo: { defaultDescription: `Profile, services and appointment information for ${options.name}.` },
})
write('contact.md', {
  phone: '', email: '', whatsapp: '', bookingPhone: '', bookingUrl: '', visitingDays: [], latitude: null, longitude: null,
})
for (const lang of languages) {
  write(`${lang}/profile.md`, {
    salutation, firstName, middleName, lastName, designation: labels[lang], affiliation: '', role: '', yearsOfExperience: '',
    languages: [], bio: '', specialization: labels[lang], specializationSummary: '', specializationTags: [], qualifications: [],
  })
  write(`${lang}/chamber.md`, {
    chamber: { name: '', address: '', visitingDays: '', visitingHours: '', googleMapsUrl: '' }, availability: '', availabilityNote: '',
  })
}

const hasServices = fs.existsSync(path.join(contents, 'specialities', speciality, languages[0], 'services'))
console.log(`Created contents/doctors/${slug}

Next:
1. Fill in contact.md and ${languages.map(lang => `${lang}/profile.md, ${lang}/chamber.md`).join(', ')}
2. Add the portrait as contents/doctors/${slug}/photo.jpg
3. ${hasServices ? `Check the ${speciality} services with the doctor; they appear automatically`
    : `Write the first services in contents/specialities/${speciality}/${languages[0]}/services/; every later ${speciality} doctor reuses them`}
4. Preview: DOCTOR=${slug} ./run.sh

See docs/new-doctor.md for details.`)
