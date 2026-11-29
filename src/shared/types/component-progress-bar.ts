import type { ComponentPropsWithRef, ReactNode } from 'react'

export interface ComponentProgressBarProps extends Omit<ComponentPropsWithRef<'div'>, 'children'> {
  value: number
  max?: number
  label?: ReactNode
  /** Muestra el porcentaje a la derecha del label. */
  showValue?: boolean
}
