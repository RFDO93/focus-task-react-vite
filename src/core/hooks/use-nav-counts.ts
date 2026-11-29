import { toDateKey } from '@core/utils'
import { useTasks } from '@modules/tasks/hooks'
import { countTasksByStatus } from '@modules/tasks/utils'
import type { NavCounts } from '@core/types'

/** Contadores de la navegación: pendientes de hoy (incluye vencidas) y pendientes totales. */
export function useNavCounts(): NavCounts {
  const { tasks } = useTasks()
  const counts = countTasksByStatus(tasks, toDateKey())
  return {
    today: counts.today + counts.overdue,
    pending: counts.all - counts.completed,
  }
}
