import { UNCATEGORIZED } from '@modules/categories/constants'
import type { Task } from '@modules/tasks/types'

/** Nº de tareas no archivadas por id de categoría; las que no tienen categoría cuentan en `'none'`. */
export function countTasksByCategory(tasks: readonly Task[]): Map<string, number> {
  const counts = new Map<string, number>()
  for (const task of tasks) {
    if (task.archived) continue
    const key = task.category ?? UNCATEGORIZED.id
    counts.set(key, (counts.get(key) ?? 0) + 1)
  }
  return counts
}
