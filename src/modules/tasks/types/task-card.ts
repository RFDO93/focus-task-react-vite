import type { ComponentPropsWithRef, ReactNode } from 'react'
import type { Priority } from './task'

export interface TaskCardProps extends Omit<ComponentPropsWithRef<'article'>, 'title'> {
  title: string
  description?: string
  /** Ids de categorías; vacío o sin valor no muestra pills. */
  categories?: string[]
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
