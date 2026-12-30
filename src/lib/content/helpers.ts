export function text(content: object | null | undefined, key: string, fallback = ''): string {
  const value = (content as Record<string, unknown> | null | undefined)?.[key]
  return typeof value === 'string' ? value : fallback
}

export function list(content: object | null | undefined, key: string): string[] {
  const value = (content as Record<string, unknown> | null | undefined)?.[key]
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
}
