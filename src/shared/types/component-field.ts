import type { ReactNode } from 'react'

/** Props comunes de label, ayuda y error para los campos de formulario. */
export interface ComponentFieldMessages {
  label?: ReactNode
  hint?: ReactNode
  error?: ReactNode
}

export interface ComponentFieldProps extends ComponentFieldMessages {
  id: string
  className?: string
  children: ReactNode
}
