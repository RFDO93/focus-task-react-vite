import type { ComponentPropsWithRef, ReactNode } from 'react'
import type { Priority } from './task'

export interface TaskCardProps extends Omit<ComponentPropsWithRef<'article'>, 'title'> {
  title: string
  description?: string
  /** Id de categoría; sin valor (o null) no se muestra la pill. */
  category?: string | null
  priority?: Priority
  /** Metadato libre: hora, fecha límite, duración estimada… */
  meta?: ReactNode
  completed: boolean
  onCompletedChange: (completed: boolean) => void
  /** Acciones a la derecha (p. ej. ComponentIconButton de menú). */
  actions?: ReactNode
  /** Recorta la descripción a una línea (listas densas como Hoy). */
  clampDescription?: boolean
}
