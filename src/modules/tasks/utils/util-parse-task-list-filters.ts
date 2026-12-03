import { DEFAULT_TASK_LIST_FILTERS, LIST_PRIORITY, LIST_TASK_SORT, LIST_TASK_STATUS_FILTER } from '@modules/tasks/constants'
import type { TaskListFilters } from '@modules/tasks/types'

function pick<T extends string>(value: string | null, allowed: readonly T[]): T | null {
  return allowed.find((item) => item === value) ?? null
}

/** Lee los filtros de la URL; los valores desconocidos se ignoran. */
export function parseTaskListFilters(params: URLSearchParams): TaskListFilters {
  return {
    status: pick(params.get('estado'), LIST_TASK_STATUS_FILTER) ?? DEFAULT_TASK_LIST_FILTERS.status,
    // Cualquier id: las categorías son del usuario. Uno inexistente se muestra como «Categoría eliminada».
    category: params.get('categoria')?.trim() || null,
    priority: pick(params.get('prioridad'), LIST_PRIORITY),
    q: params.get('q') ?? '',
    sort: pick(params.get('orden'), LIST_TASK_SORT) ?? DEFAULT_TASK_LIST_FILTERS.sort,
    archived: params.get('archivadas') === '1',
  }
}
