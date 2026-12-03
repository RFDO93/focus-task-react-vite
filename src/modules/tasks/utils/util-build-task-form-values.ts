import { DEFAULT_REMINDER_MINUTES } from '@modules/tasks/constants'
import type { Task, TaskFormValues } from '@modules/tasks/types'

/**
 * Valores iniciales del formulario: los de la tarea al editar, o una tarea nueva para hoy
 * en `defaultCategoryId` (por defecto, sin categoría).
 */
export function buildTaskFormValues(
  task: Task | null,
  todayKey: string,
  defaultCategoryId: string | null = null,
): TaskFormValues {
  if (!task) {
    return {
      title: '',
      description: '',
      category: defaultCategoryId,
      priority: 'medium',
      dueDate: todayKey,
      dueTime: '',
      subtasks: [],
      reminderEnabled: false,
      reminder: DEFAULT_REMINDER_MINUTES,
      repeat: 'none',
    }
  }
  return {
    title: task.title,
    description: task.description,
    category: task.category,
    priority: task.priority,
    dueDate: task.dueDate ?? '',
    dueTime: task.dueTime ?? '',
    subtasks: task.subtasks.map((subtask) => ({ ...subtask })),
    reminderEnabled: task.reminder !== null,
    reminder: task.reminder ?? DEFAULT_REMINDER_MINUTES,
    repeat: task.repeat,
  }
}
