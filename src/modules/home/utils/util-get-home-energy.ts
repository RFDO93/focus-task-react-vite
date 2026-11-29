import type { HomeEnergy, HomeEnergyLevel } from '@modules/home/types'
import type { Task } from '@modules/tasks/types'

function toLevel(total: number, completedPercent: number): HomeEnergyLevel {
  if (total === 0) return 'rest'
  if (completedPercent >= 75) return 'peak'
  if (completedPercent >= 35) return 'steady'
  return 'starting'
}

/** Indicador "Energía del día" a partir de las tareas de Hoy. */
export function getHomeEnergy(todayTasks: readonly Task[]): HomeEnergy {
  const total = todayTasks.length
  const completed = todayTasks.filter((task) => task.completed).length
  const urgentPending = todayTasks.filter((task) => !task.completed && task.priority === 'high').length
  const completedPercent = total > 0 ? Math.round((completed / total) * 100) : 0
  const urgentPercent = total > 0 ? Math.round((urgentPending / total) * 100) : 0
  return { level: toLevel(total, completedPercent), completedPercent, urgentPercent, urgentPending }
}
