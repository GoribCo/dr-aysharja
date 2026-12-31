import type { ContentLanguage, DoctorNameParts, ProfileContent, PatientReview, Chamber, Weekday } from '../types'
import { doctorFile, readMarkdown, readRequiredData } from './sources'

export const WEEKDAYS: Weekday[] = ['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri']

/** The doctor's file in this language, or English while a translation is missing. */
function localizedFile(lang: ContentLanguage, name: string): string {
  const requested = doctorFile(`${lang}/${name}`)
  return readMarkdown(requested) ? requested : doctorFile(`en/${name}`)
}

function text(data: Record<string, unknown>, key: string, filename: string): string {
  if (typeof data[key] !== 'string') throw new Error(`${filename}: ${key} must be text. Use "" for an empty value and quote phone numbers.`)
  return data[key]
}

export type DoctorDetails = DoctorNameParts & Omit<ProfileContent, 'doctorName'> & {
  qualifications: string[]
  specialization: string
}

export function loadDoctorDetails(lang: ContentLanguage): DoctorDetails {
  const filename = localizedFile(lang, 'profile.md')
  const data = readRequiredData(filename)
  for (const key of ['salutation', 'firstName', 'middleName', 'lastName', 'designation', 'affiliation', 'role', 'yearsOfExperience', 'bio', 'specializationSummary', 'specialization']) text(data, key, filename)
  for (const key of ['qualifications', 'languages', 'specializationTags']) {
    if (!Array.isArray(data[key]) || !data[key].every(item => typeof item === 'string')) {
      throw new Error(`${filename}: ${key} must be a list of text values. Use [] for an empty list.`)
    }
  }
  return data as unknown as DoctorDetails
}

export function loadPractice(lang: ContentLanguage) {
  const contactFile = doctorFile('contact.md')
  const data = readRequiredData(contactFile)
  for (const key of ['phone', 'email', 'whatsapp', 'bookingPhone', 'bookingUrl']) text(data, key, contactFile)
  for (const key of ['latitude', 'longitude']) {
    if (data[key] !== null && (typeof data[key] !== 'number' || !Number.isFinite(data[key]))) {
      throw new Error(`${contactFile}: ${key} must be a number or null.`)
    }
  }
  const visitingDays = data.visitingDays ?? []
  if (!Array.isArray(visitingDays) || !visitingDays.every(day => WEEKDAYS.includes(day))) {
    throw new Error(`${contactFile}: visitingDays must be a list using ${WEEKDAYS.join(', ')}. Use [] for none.`)
  }
  const chamberFile = localizedFile(lang, 'chamber.md')
  const localized = readRequiredData(chamberFile)
  const chamber = localized.chamber as Record<string, unknown> | undefined
  if (!chamber) throw new Error(`${chamberFile}: missing chamber`)
  const fields = Object.fromEntries(['name', 'address', 'visitingDays', 'visitingHours', 'googleMapsUrl']
    .map(key => [key, text(chamber, key, `${chamberFile}: chamber`)])) as Omit<Chamber, 'phone'>
  return {
    phone: data.phone as string, email: data.email as string, whatsapp: data.whatsapp as string,
    bookingPhone: (data.bookingPhone || data.phone) as string, bookingUrl: data.bookingUrl as string,
    latitude: data.latitude as number | null, longitude: data.longitude as number | null,
    visitingDays: visitingDays as Weekday[],
    chamber: { ...fields, phone: (data.bookingPhone || data.phone) as string },
    availability: text(localized, 'availability', chamberFile),
    availabilityNote: text(localized, 'availabilityNote', chamberFile),
  }
}

export function loadPatientFeedback(lang: ContentLanguage) {
  const filename = doctorFile(`${lang}/reviews.md`)
  const data = readMarkdown(filename)?.data
  if (!data) return { featuredQuote: '', featuredAuthor: '', reviews: [] }
  const featuredQuote = text(data, 'featuredQuote', filename)
  const featuredAuthor = text(data, 'featuredAuthor', filename)
  if (!Array.isArray(data.reviews)) throw new Error(`${filename}: reviews must be a list. Use [] for no reviews.`)
  for (const entry of data.reviews) {
    if (!entry || typeof entry !== 'object') throw new Error(`${filename}: every review must contain named fields.`)
    for (const key of ['name', 'date', 'service', 'review', 'status']) text(entry, key, filename)
    if (!Number.isInteger(entry.rating) || entry.rating < 1 || entry.rating > 5) throw new Error(`${filename}: review rating must be a whole number from 1 to 5.`)
  }
  return { featuredQuote, featuredAuthor, reviews: data.reviews as PatientReview[] }
}
