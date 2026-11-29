import type { ComponentPropsWithRef } from 'react'
import type { ComponentSelectOption } from './component-select'

export interface ComponentCompactSelectProps extends Omit<ComponentPropsWithRef<'select'>, 'children'> {
  /** Obligatorio: los selects compactos no llevan label visible. */
  'aria-label': string
  options: ComponentSelectOption[]
  /** Icono de Material Symbols a la derecha (por defecto, `expand_more`). */
  icon?: string
  containerClassName?: string
}
