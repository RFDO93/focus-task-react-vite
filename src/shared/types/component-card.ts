import type { ComponentPropsWithRef } from 'react'

export interface ComponentCardProps extends ComponentPropsWithRef<'div'> {
  /** Eleva a tier 2 al pasar el cursor (tarjetas clicables / arrastrables). */
  interactive?: boolean
  /** `lg` = 24px de radio para módulos grandes del dashboard. */
  radius?: 'md' | 'lg'
  padding?: 'none' | 'default'
}
