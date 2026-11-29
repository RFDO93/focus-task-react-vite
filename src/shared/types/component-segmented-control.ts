import type { ReactNode } from 'react'

export interface ComponentSegmentedOption<T extends string> {
  value: T
  label: ReactNode
  icon?: ReactNode
  count?: number
  /** Clases del estado seleccionado (sustituye al estilo por defecto). */
  selectedClassName?: string
}

export interface ComponentSegmentedControlProps<T extends string> {
  options: ComponentSegmentedOption<T>[]
  value: T
  onValueChange: (value: T) => void
  'aria-label': string
  fullWidth?: boolean
  className?: string
}
