import type { TaskSort } from '@modules/tasks/types'

/** Pestañas de la lista de Hoy. */
export type HomeTaskFilter = 'all' | 'pending' | 'completed'

export type HomeTaskFilterCounts = Record<HomeTaskFilter, number>

/** Órdenes que ofrece Inicio (subconjunto de `TaskSort`). */
export type HomeTaskSort = Extract<TaskSort, 'priority-desc' | 'date-asc' | 'alpha-asc'>
