export type HomeEnergyLevel = 'starting' | 'steady' | 'peak' | 'rest'

export interface HomeEnergy {
  level: HomeEnergyLevel
  /** 0–100: parte completada de las tareas de hoy. */
  completedPercent: number
  /** 0–100: parte pendiente urgente (prioridad alta). */
  urgentPercent: number
  urgentPending: number
}
