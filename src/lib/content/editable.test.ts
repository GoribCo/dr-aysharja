import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import matter from 'gray-matter'
import { listContentLanguages, loadDoctorContent, loadContentSection, loadDoctorServices } from './loaders'
import { loadDoctorDetails, loadPractice } from './editable'

function fixture(run: (edit: (filename: string, update: (data: any) => void) => void) => void) {
  const original = process.cwd()
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'doctor-editing-'))
  fs.cpSync(path.join(original, 'contents'), path.join(dir, 'contents'), { recursive: true })
  process.chdir(dir)
  try {
    run((filename, update) => {
      const full = path.join(dir, 'contents', filename)
      const parsed = matter(fs.readFileSync(full, 'utf8'))
      const data = structuredClone(parsed.data)
      update(data)
      fs.writeFileSync(full, matter.stringify(parsed.content, data))
    })
  } finally {
    process.chdir(original)
    fs.rmSync(dir, { recursive: true, force: true })
  }
}

test('one practice edit updates Home, Appointment, Contact and shared booking details', () => fixture(edit => {
  edit('doctors/dr-aysharja/contact.md', data => {
    data.phone = '+8801000000000'
    data.bookingPhone = ''
  })
  edit('doctors/dr-aysharja/en/chamber.md', data => {
    data.chamber.name = 'Updated Clinic'
    data.chamber.address = 'New address'
    data.chamber.visitingDays = 'Monday'
    data.chamber.visitingHours = '10 AM–2 PM'
  })
  const data = loadDoctorContent('en')
  assert.equal((data.home as any).chamberName, 'Updated Clinic')
  assert.equal((data.home as any).chamberAddress, 'New address')
  assert.equal((data.home as any).consultationDays, 'Monday, 10 AM–2 PM')
  assert.deepEqual(data.appointment?.chambers, data.contact?.chambers)
  assert.equal(data.appointment?.chambers?.[0].name, 'Updated Clinic')
  assert.equal(data.site.appointment?.phone, '+8801000000000')
  assert.equal(data.site.contact?.phone, '+8801000000000')
  assert.equal((loadContentSection('home.md', 'en') as any).chamberName, 'Updated Clinic')
}))

test('one doctor edit updates names, homepage credentials, profile and Qualifications', () => fixture(edit => {
  edit('doctors/dr-aysharja/en/profile.md', data => {
    data.firstName = 'Updated'
    data.qualifications = ['Degree One', 'Degree Two']
    data.languages = ['Bengali', 'English', 'Hindi']
  })
  const data = loadDoctorContent('en')
  assert.match((data.profile as any).doctorName, /Updated/)
  assert.match((data.home as any).doctorName, /Updated/)
  assert.deepEqual((data.home as any).credentialItems, ['Degree One', 'Degree Two'])
  assert.match(data.qualifications?.content ?? '', /- \*\*Degree One\*\*\n- \*\*Degree Two\*\*/)
  assert.ok((data.profile as any).languages.includes('Hindi'))
  assert.doesNotMatch(JSON.stringify(data), /{{\s*\w+\s*}}/)
}))

test('service title and visibility changes reach Home without a second service list', () => fixture(edit => {
  const serviceFile = fs.readdirSync('contents/specialities/orthopaedic/en/services').find(file => file.endsWith('.md'))!
  edit(`specialities/orthopaedic/en/services/${serviceFile}`, data => { data.title = 'Updated service'; data.order = -1; data.visible = true })
  assert.equal((loadDoctorContent('en').home as any).services[0], 'Updated service')
  edit(`specialities/orthopaedic/en/services/${serviceFile}`, data => { data.visible = false })
  const data = loadDoctorContent('en')
  assert.ok(!(data.home as any).services.includes('Updated service'))
  assert.ok(!data.servicesList.some(service => service.title === 'Updated service'))
}))

test('separate booking number, empty chamber and hidden pages are supported', () => fixture(edit => {
  edit('doctors/dr-aysharja/contact.md', data => {
    data.phone = '+8801000000000'
    data.bookingPhone = '+8801000000001'
  })
  edit('doctors/dr-aysharja/en/chamber.md', data => {
    for (const key of Object.keys(data.chamber)) data.chamber[key] = ''
  })
  edit('doctors/dr-aysharja/en/awards.md', data => { data.visible = false })
  const data = loadDoctorContent('en')
  assert.equal(data.site.appointment?.phone, '+8801000000001')
  assert.equal(data.site.contact?.phone, '+8801000000000')
  assert.equal(data.appointment?.chambers, undefined)
  assert.equal(data.awards?.isVisible, false)
}))

test('doctor and practice field errors identify the editable file', () => fixture(edit => {
  edit('doctors/dr-aysharja/en/profile.md', data => { data.qualifications = 'not a list' })
  assert.throws(() => loadDoctorDetails('en'), /doctors\/dr-aysharja\/en\/profile.md: qualifications/)
  edit('doctors/dr-aysharja/contact.md', data => { data.phone = 12345 })
  assert.throws(() => loadPractice('en'), /doctors\/dr-aysharja\/contact.md: phone/)
}))

test('feedback records stay separate from page copy and feed both displays', () => fixture(edit => {
  edit('doctors/dr-aysharja/en/reviews.md', data => {
    data.featuredQuote = 'A selected quotation.'
    data.featuredAuthor = 'Patient A'
    data.reviews = [{ name: 'Patient A', rating: 5, date: 'September 2026', service: 'Consultation', review: 'A selected quotation.', status: 'approved' }]
  })
  const data = loadDoctorContent('en')
  assert.equal((data.home as any).testimonial, 'A selected quotation.')
  assert.equal((data.home as any).testimonialAuthor, 'Patient A')
  assert.equal((data.review as any).reviews.length, 1)
  assert.equal((data.review as any).reviews[0].review, 'A selected quotation.')
}))

test('another speciality and online-only booking are configured entirely through content', () => fixture(edit => {
  edit('doctors/dr-aysharja/site.md', data => {
    data.defaultLanguage = 'en'
    data.speciality = 'cardiology'
    data.branding = { shortName: 'Heart Clinic', icon: '/icon.svg' }
    data.showWebsiteInquiry = false
  })
  edit('doctors/dr-aysharja/en/profile.md', data => {
    data.firstName = 'Alex'
    data.middleName = ''
    data.lastName = 'Morgan'
    data.designation = 'Cardiology Specialist'
    data.role = 'Cardiology Specialist'
    data.specialization = 'Cardiology'
    data.bio = 'Meet {{doctorName}}.'
    data.affiliation = 'Example Hospital'
  })
  edit('doctors/dr-aysharja/contact.md', data => {
    data.phone = ''
    data.bookingPhone = ''
    data.bookingUrl = 'https://example.com/appointments'
  })
  const data = loadDoctorContent()
  assert.equal((data.profile as any).doctorName, 'Dr. Alex Morgan')
  assert.equal(data.site.speciality, 'cardiology')
  assert.equal(data.site.defaultLanguage, 'en')
  assert.equal(data.site.branding?.shortName, 'Heart Clinic')
  assert.equal(data.site.appointment?.url, 'https://example.com/appointments')
  assert.equal(data.site.appointment?.phone, '')
  assert.equal(data.resources.settings, null)
}))

test('a second doctor reuses shared wording and speciality services, and overrides only what differs', () => fixture(edit => {
  const doctors = path.join(process.cwd(), 'contents/doctors')
  fs.mkdirSync(path.join(doctors, 'dr-second/en/services'), { recursive: true })
  for (const file of ['site.md', 'contact.md', 'en/profile.md', 'en/chamber.md']) {
    fs.copyFileSync(path.join(doctors, 'dr-aysharja', file), path.join(doctors, 'dr-second', file))
  }
  edit('doctors/dr-second/site.md', data => { data.defaultLanguage = 'en' })
  edit('doctors/dr-second/en/profile.md', data => { data.firstName = 'Second' })
  fs.writeFileSync(path.join(doctors, 'dr-second/en/home.md'), '---\nheroDescription: My own words.\n---\n')
  fs.writeFileSync(path.join(doctors, 'dr-second/en/services/fracture-care.md'), '---\ntitle: Fracture clinic\n---\n')
  fs.writeFileSync(path.join(doctors, 'dr-second/en/services/rehabilitation.md'), '---\nvisible: false\n---\n')

  const original = loadDoctorContent('en')
  process.env.DOCTOR = 'dr-second'
  try {
    const second = loadDoctorContent('en')
    assert.match((second.home as any).doctorName, /Second/)
    assert.equal((second.home as any).heroDescription, 'My own words.')
    assert.equal((second.home as any).introText, (original.home as any).introText)
    assert.equal(second.servicesList.length, original.servicesList.length - 1)
    const fracture = second.servicesList.find(service => service.id === 'fracture-care')!
    assert.equal(fracture.title, 'Fracture clinic')
    assert.equal(fracture.bodyPoint, 'wrist')
    assert.ok(fracture.content.trim())
    assert.equal(second.site.profileImage, '/doctor-placeholder.svg')
    assert.equal(second.awards, null)
    assert.deepEqual(listContentLanguages(), ['en'])
  } finally {
    delete process.env.DOCTOR
  }
}))

test('an unknown doctor, visiting day or body part is rejected with a clear message', () => fixture(edit => {
  process.env.DOCTOR = 'nobody'
  try { assert.throws(() => loadDoctorContent('en'), /Unknown doctor "nobody"/) } finally { delete process.env.DOCTOR }
  edit('specialities/orthopaedic/en/services/fracture-care.md', data => { data.bodyPoint = 'tail' })
  assert.throws(() => loadDoctorServices('en'), /fracture-care.*bodyPoint/)
  edit('doctors/dr-aysharja/contact.md', data => { data.visitingDays = ['Monday'] })
  assert.throws(() => loadPractice('en'), /visitingDays/)
}))

test('a doctor\'s own design is fixed; others follow defaultDesign, which may be dynamic', () => fixture(edit => {
  const design = () => loadDoctorContent('en').site.design
  edit('settings.md', data => { data.defaultDesign = 'dynamic' })
  assert.equal(design(), 'signboard')
  edit('doctors/dr-aysharja/site.md', data => { delete data.design })
  assert.equal(design(), 'dynamic')
  edit('settings.md', data => { data.defaultDesign = 'signboard' })
  assert.equal(design(), 'signboard')
  edit('settings.md', data => { delete data.defaultDesign })
  assert.equal(design(), 'classic')
  edit('settings.md', data => { data.defaultDesign = 'poster' })
  assert.throws(design, /settings.md: defaultDesign must be classic, signboard, dynamic/)
  edit('doctors/dr-aysharja/site.md', data => { data.design = 'poster' })
  assert.throws(design, /site.md: design must be classic, signboard, dynamic/)
}))
