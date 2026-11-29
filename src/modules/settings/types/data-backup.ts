import type { Settings } from '@core/types'
import type { Task } from '@modules/tasks/types'

/** Copia completa de los datos (GET /data/export, POST /data/import). */
export interface DataBackup {
  version: 1
  exportedAt: string
  tasks: Task[]
  settings: Settings
}

export interface ImportDataResult {
  imported: number
  /** Tareas cuyo id ya existía (no se duplican). */
  skipped: number
}
