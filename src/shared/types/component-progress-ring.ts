import type { ReactNode } from 'react'

export interface ComponentProgressRingProps {
  value: number
  max?: number
  /** Diámetro en px. */
  size?: number
  strokeWidth?: number
  /** Contenido central; por defecto el porcentaje. */
  children?: ReactNode
  /** Texto pequeño bajo el porcentaje por defecto (p. ej. "avance"). */
  caption?: string
  'aria-label'?: string
  className?: string
}
