import { UNCATEGORIZED } from '@modules/categories/constants'
import type { Task } from '@modules/tasks/types'

/** Nº de tareas no archivadas por id de categoría (una tarea cuenta en cada una de las suyas); sin categoría cuentan en `'none'`. */
export function countTasksByCategory(tasks: readonly Task[]): Map<string, number> {
  const counts = new Map<string, number>()
  for (const task of tasks) {
    if (task.archived) continue
    const keys = task.categories.length > 0 ? task.categories : [UNCATEGORIZED.id]
    for (const key of keys) counts.set(key, (counts.get(key) ?? 0) + 1)
  }
  return counts
}
