import type { ComponentPropsWithRef, ReactNode } from 'react'

export interface ComponentFabProps extends ComponentPropsWithRef<'button'> {
  icon: ReactNode
  /** Texto opcional: con label se muestra como pill, sin él como círculo. */
  label?: string
  /** Fija el botón abajo a la derecha respetando el safe-area. */
  fixed?: boolean
}
