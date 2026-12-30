import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import type { ContentLanguage } from '../types'

/**
 * Content is layered: shared → speciality → doctor. A later layer only needs the
 * fields it changes, so nothing is repeated between doctors.
 */
export type MarkdownFile = { data: Record<string, unknown>; body: string }

export function contentPath(...parts: string[]): string {
  return path.join(process.cwd(), 'contents', ...parts)
}

export function readMarkdown(relativePath: string): MarkdownFile | null {
  const filename = contentPath(relativePath)
  if (!fs.existsSync(filename)) return null
  const { data, content } = matter(fs.readFileSync(filename, 'utf8'))
  return { data: structuredClone(data), body: content }
}

/** Read a file that must exist; validated before static publication. */
export function readRequiredData(relativePath: string): Record<string, unknown> {
  const file = readMarkdown(relativePath)
  if (!file) throw new Error(`contents/${relativePath}: file not found.`)
  return file.data
}

export function listDoctors(): string[] {
  const root = contentPath('doctors')
  if (!fs.existsSync(root)) return []
  return fs.readdirSync(root).filter(name => fs.existsSync(path.join(root, name, 'site.md'))).sort()
}

/** The website being built: the DOCTOR environment variable, or defaultDoctor in settings.md. */
export function getDoctorSlug(): string {
  const slug = process.env.DOCTOR?.trim() || String(readRequiredData('settings.md').defaultDoctor ?? '')
  const doctors = listDoctors()
  if (!doctors.includes(slug)) throw new Error(`Unknown doctor "${slug}". Available: ${doctors.join(', ')}`)
  return slug
}

export function doctorFile(relativePath: string): string {
  return `doctors/${getDoctorSlug()}/${relativePath}`
}

export function getSpecialityKey(): string {
  const file = doctorFile('site.md')
  const key = readRequiredData(file).speciality ?? 'other'
  if (typeof key !== 'string' || !fs.existsSync(contentPath('specialities', key, 'speciality.md'))) {
    throw new Error(`${file}: speciality must match a folder in contents/specialities/.`)
  }
  return key
}

/** Merge files field by field; the last file with body text supplies the body. */
export function mergeMarkdown(relativePaths: string[]): MarkdownFile | null {
  const files = relativePaths.map(readMarkdown).filter((file): file is MarkdownFile => file !== null)
  if (!files.length) return null
  return {
    data: Object.assign({}, ...files.map(file => file.data)),
    body: files.map(file => file.body).filter(body => body.trim()).at(-1) ?? '',
  }
}

export function loadPageLayers(lang: ContentLanguage, filename: string): MarkdownFile | null {
  return mergeMarkdown([
    `shared/${lang}/${filename}`,
    `specialities/${getSpecialityKey()}/${lang}/${filename}`,
    doctorFile(`${lang}/${filename}`),
  ])
}

/** Speciality services plus the doctor's own; a file with the same name overrides fields. */
export function loadServiceLayers(lang: ContentLanguage): (MarkdownFile & { id: string })[] {
  const folders = [`specialities/${getSpecialityKey()}/${lang}/services`, doctorFile(`${lang}/services`)]
  const names = new Set(folders.flatMap(folder => fs.existsSync(contentPath(folder))
    ? fs.readdirSync(contentPath(folder)).filter(name => name.endsWith('.md')) : []))
  return [...names].map(name => ({
    id: name.replace(/\.md$/, ''),
    ...mergeMarkdown(folders.map(folder => `${folder}/${name}`))!,
  }))
}

const PHOTO_TYPES: Record<string, string> = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' }

/** photo.jpg, photo.png or photo.webp in the doctor's folder; null when there is none yet. */
export function findDoctorPhoto(): { name: string; type: string; file: string } | null {
  for (const [extension, type] of Object.entries(PHOTO_TYPES)) {
    const name = `photo.${extension}`
    const file = contentPath(doctorFile(name))
    if (fs.existsSync(file)) return { name, type, file }
  }
  return null
}
