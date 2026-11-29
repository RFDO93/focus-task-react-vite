/** Identificador corto legible: `#TSK-1A2B3C`. */
export function getShortTaskId(id: string): string {
  return `#TSK-${id.replace(/[^a-z0-9]/gi, '').slice(0, 6).toUpperCase()}`
}
