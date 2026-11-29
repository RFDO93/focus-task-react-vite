import type { Task } from '@modules/tasks/types'

/** Pendientes primero y completadas al final, manteniendo el orden relativo de cada grupo. */
export function pendingFirst(tasks: readonly Task[]): Task[] {
  return [...tasks.filter((task) => !task.completed), ...tasks.filter((task) => task.completed)]
}
