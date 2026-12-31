import type { BodyPoint, DoctorService } from '../types'

/** Joint positions on the walking figure (400 × 580). */
export const JOINTS: Record<BodyPoint, [x: number, y: number]> = {
  shoulder: [207, 146], spine: [204, 228], wrist: [322, 268], hip: [198, 322], knee: [262, 424], ankle: [98, 520],
}

/** Split services between the figure and the plain list beneath it. One service per body part. */
export function splitByBodyPoint(services: DoctorService[]) {
  const onMap = new Map<BodyPoint, DoctorService>()
  const others: DoctorService[] = []
  for (const service of services) {
    if (service.bodyPoint && !onMap.has(service.bodyPoint)) onMap.set(service.bodyPoint, service)
    else others.push(service)
  }
  // Top to bottom on the figure, so the narrow layout's lines do not cross.
  const mapped = [...onMap].sort(([a], [b]) => JOINTS[a][1] - JOINTS[b][1]).map(([point, service]) => ({ point, service }))
  return { mapped, others }
}
