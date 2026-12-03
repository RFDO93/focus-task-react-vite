import type { ReactNode } from 'react'

export interface TaskSortableListProps {
  /** Ids en el orden actual. */
  ids: string[]
  /** Sin arrastre (p. ej. vista previa de solo lectura). */
  disabled?: boolean
  /** `activeId` se suelta en la posición de `overId`. */
  onReorder: (activeId: string, overId: string) => void
  children: ReactNode
}

export interface TaskSortableItemProps {
  id: string
  /** Nombre del elemento, para la etiqueta accesible del asa. */
  label: string
  disabled?: boolean
  className?: string
  /** Recibe el asa de arrastre (null si está desactivado) para colocarla donde convenga. */
  children: (handle: ReactNode) => ReactNode
}
