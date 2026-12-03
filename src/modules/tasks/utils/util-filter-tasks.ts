import { normalizeText } from '@core/utils'
import { UNCATEGORIZED } from '@modules/categories/constants'
import type { GetTasksParams, Task } from '@modules/tasks/types'
import { matchesStatusFilter } from './util-matches-status-filter'
import { sortTasks } from './util-sort-tasks'

/** Aplica filtros y orden en el cliente. Misma lógica que describe el contrato de `GET /tasks`. */
export function filterTasks(tasks: readonly Task[], params: GetTasksParams, todayKey: string): Task[] {
  const query = params.q ? normalizeText(params.q) : ''

  const filtered = tasks.filter((task) => {
    if (task.archived && !params.includeArchived) return false
    if (params.status && !matchesStatusFilter(task, params.status, todayKey)) return false
    // Equivalente a GET /tasks: la tarea contiene la categoría; «sin categoría» = lista vacía.
    if (params.category) {
      const matches =
        params.category === UNCATEGORIZED.id ? task.categories.length === 0 : task.categories.includes(params.category)
      if (!matches) return false
    }
    if (params.priority && task.priority !== params.priority) return false
    if (query && !normalizeText(`${task.title} ${task.description}`).includes(query)) return false
    return true
  })

  return sortTasks(filtered, params.sort)
}
