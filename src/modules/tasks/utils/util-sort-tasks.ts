import { LIST_PRIORITY } from '@modules/tasks/constants'
import type { Task, TaskSort } from '@modules/tasks/types'

/** Fecha y hora comparables; sin fecha al final. */
function dueKey(task: Task): string {
  return task.dueDate ? `${task.dueDate}T${task.dueTime ?? '23:59'}` : '9999-12-31T23:59'
}

const COMPARATORS: Record<TaskSort, (a: Task, b: Task) => number> = {
  'date-asc': (a, b) => dueKey(a).localeCompare(dueKey(b)),
  'priority-desc': (a, b) =>
    LIST_PRIORITY.indexOf(a.priority) - LIST_PRIORITY.indexOf(b.priority) || dueKey(a).localeCompare(dueKey(b)),
  'alpha-asc': (a, b) => a.title.localeCompare(b.title, 'es', { sensitivity: 'base' }),
  'created-desc': (a, b) => b.createdAt.localeCompare(a.createdAt),
}

/** Devuelve una copia ordenada (no muta la entrada). */
export function sortTasks(tasks: readonly Task[], sort: TaskSort = 'date-asc'): Task[] {
  return [...tasks].sort(COMPARATORS[sort])
}
