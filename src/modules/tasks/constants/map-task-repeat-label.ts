import type { TaskRepeat } from '@modules/tasks/types'

export const MAP_TASK_REPEAT_LABEL: Record<TaskRepeat, string> = {
  none: 'No repetir',
  daily: 'Diario',
  weekly: 'Semanal',
  monthly: 'Mensual',
}
