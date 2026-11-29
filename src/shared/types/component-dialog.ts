import type { ReactNode } from 'react'

export type ComponentDialogVariant = 'modal' | 'sheet'

export interface ComponentDialogProps {
  open: boolean
  onClose: () => void
  /** `modal`: centrado. `sheet`: hoja inferior en móvil y panel lateral derecho desde md. */
  variant?: ComponentDialogVariant
  title: ReactNode
  description?: ReactNode
  /** Icono de Material Symbols junto al título. */
  icon?: string
  footer?: ReactNode
  /** Cierra al pulsar fuera del panel o con Esc (por defecto sí). */
  dismissible?: boolean
  className?: string
  children?: ReactNode
}
