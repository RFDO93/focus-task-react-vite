import type { ComponentPropsWithRef, ReactNode } from 'react'

export interface ComponentChipProps extends ComponentPropsWithRef<'button'> {
  /** Si se define, el chip es un toggle (`aria-pressed`). */
  selected?: boolean
  /** `solid`: fondo primario al seleccionar (fechas, estados). `ring`: anillo primario (categorías). */
  appearance?: 'solid' | 'ring'
  /** Nombre de Material Symbols o nodo. */
  icon?: string | ReactNode
  /** Clase de color de fondo para el punto (p. ej. `bg-primary`). */
  dotClassName?: string
  count?: number
  size?: 'sm' | 'md'
}
