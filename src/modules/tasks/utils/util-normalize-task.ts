import type { Task } from '@modules/tasks/types'

/** Respuesta de un backend anterior a `categories`: traía `category: string | null`. */
type LegacyTask = Omit<Task, 'categories'> & { categories?: string[]; category?: string | null }

/**
 * Garantiza `categories: string[]` aunque la tarea venga de un backend sin desplegar
 * o de una caché anterior al cambio (convierte el antiguo `category`).
 */
export function normalizeTask(task: Task | LegacyTask): Task {
  if (Array.isArray(task.categories)) return task as Task
  const { category, ...rest } = task as LegacyTask
  return { ...rest, categories: category ? [category] : [] }
}
