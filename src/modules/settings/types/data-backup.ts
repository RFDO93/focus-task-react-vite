import type { Settings } from '@core/types'
import type { Category } from '@modules/categories/types'
import type { Task } from '@modules/tasks/types'

/** Copia completa de los datos (GET /data/export, POST /data/import). */
export interface DataBackup {
  /** 1: sin categorías (enum fijo). 2: incluye las categorías del usuario. */
  version: 1 | 2
  exportedAt: string
  /** Solo en version 2. */
  categories?: Omit<Category, 'taskCount'>[]
  tasks: Task[]
  settings: Settings
}

export interface ImportDataResult {
  imported: number
  /** Tareas cuyo id ya existía (no se duplican). */
  skipped: number
  /** Categorías nuevas añadidas. */
  categoriesImported?: number
}
