import { toDateKey } from '@core/utils'

/** `focus-task-2026-11-24.json` */
export function buildBackupFilename(extension: 'json' | 'csv', date: Date = new Date()): string {
  return `focus-task-${toDateKey(date)}.${extension}`
}
