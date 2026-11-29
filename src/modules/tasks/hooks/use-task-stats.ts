import { toDateKey } from '@core/utils'
import { countTasksByStatus, getTaskProgress, getTaskStreak, getWeeklyStats } from '@modules/tasks/utils'
import { useTasks } from './use-tasks'

/** Métricas derivadas para Inicio y Lista: progreso de hoy, semana, racha y contadores. */
export function useTaskStats() {
  const { tasks, isLoading } = useTasks()
  const todayKey = toDateKey()

  return {
    todayKey,
    isLoading,
    progress: getTaskProgress(tasks, todayKey),
    weekly: getWeeklyStats(tasks, todayKey),
    streak: getTaskStreak(tasks, todayKey),
    counts: countTasksByStatus(tasks, todayKey),
  }
}
