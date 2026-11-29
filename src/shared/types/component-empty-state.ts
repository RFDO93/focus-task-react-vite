import type { ReactNode } from 'react'

export interface ComponentEmptyStateProps {
  icon?: string
  title: ReactNode
  description?: ReactNode
  action?: ReactNode
  /** `inline`: fila compacta para pies de lista. */
  layout?: 'block' | 'inline'
  className?: string
}
