import fs from 'node:fs'
import { findDoctorPhoto } from '@/lib/content/sources'

export const dynamic = 'force-static'
export const dynamicParams = false

/** Publishes only the photo of the doctor being built, straight from their content folder. */
export function generateStaticParams() {
  const photo = findDoctorPhoto()
  // Static export needs at least one entry even when no photo has been added.
  return [{ file: photo?.name ?? 'none.txt' }]
}

export function GET() {
  const photo = findDoctorPhoto()
  if (!photo) return new Response('No photo')
  return new Response(new Uint8Array(fs.readFileSync(photo.file)), { headers: { 'Content-Type': photo.type } })
}
