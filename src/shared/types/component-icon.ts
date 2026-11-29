import type { ComponentPropsWithRef } from 'react'

export type ComponentIconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

export interface ComponentIconProps extends Omit<ComponentPropsWithRef<'span'>, 'children'> {
  /** Nombre del símbolo de Material Symbols, p. ej. `wb_sunny`, `check_circle`. */
  name: string
  filled?: boolean
  /** Sin size hereda 20px; dentro de botones e inputs se ajusta solo. */
  size?: ComponentIconSize
  /** Si se pasa, el icono deja de ser decorativo y se anuncia. */
  label?: string
}
