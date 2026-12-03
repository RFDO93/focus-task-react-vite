import { UNCATEGORIZED } from '@modules/categories/constants'
import type { Category } from '@modules/categories/types'
import { MAP_PRIORITY_LABEL, MAP_TASK_REPEAT_LABEL } from '@modules/tasks/constants'
import type { Task } from '@modules/tasks/types'

const HEADERS = [
  'id', 'titulo', 'descripcion', 'categoria', 'prioridad', 'fecha', 'hora', 'completada',
  'completada_en', 'subtareas', 'recordatorio_min', 'repeticion', 'archivada', 'creada',
]

/** Comillas dobles escapadas y protección frente a fórmulas en hojas de cálculo. */
function cell(value: string | number | boolean | null): string {
  let text = value === null ? '' : String(value)
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`
  return /[",\n\r;]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

/** CSV (UTF-8 con BOM para que Excel respete las tildes). La categoría se escribe por su nombre. */
export function tasksToCsv(
  tasks: readonly Task[],
  categoriesById: ReadonlyMap<string, Pick<Category, 'name'>>,
): string {
  const rows = tasks.map((task) =>
    [
      task.id,
      task.title,
      task.description,
      task.categories.length > 0
        ? task.categories.map((id) => categoriesById.get(id)?.name ?? id).join(', ')
        : UNCATEGORIZED.label,
      MAP_PRIORITY_LABEL[task.priority],
      task.dueDate,
      task.dueTime,
      task.completed ? 'sí' : 'no',
      task.completedAt,
      task.subtasks.map((subtask) => `${subtask.completed ? '[x]' : '[ ]'} ${subtask.title}`).join(' | '),
      task.reminder,
      MAP_TASK_REPEAT_LABEL[task.repeat],
      task.archived ? 'sí' : 'no',
      task.createdAt,
    ]
      .map(cell)
      .join(','),
  )
  return `\uFEFF${[HEADERS.join(','), ...rows].join('\r\n')}`
}
