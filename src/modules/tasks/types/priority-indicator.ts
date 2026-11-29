import type { ComponentPropsWithRef } from 'react'
import type { Priority } from './task'

export interface PriorityIndicatorProps extends ComponentPropsWithRef<'span'> {
  priority: Priority
  /** `dot`: punto de 6px con texto opcional. `badge`: pill con fondo tintado. */
  appearance?: 'dot' | 'badge'
  /** Muestra el texto "Alta/Media/Baja" junto al punto. */
  showLabel?: boolean
}
