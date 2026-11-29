import type { ComponentPropsWithRef, ReactNode } from 'react'

export type ComponentIconButtonVariant = 'ghost' | 'secondary' | 'primary'
export type ComponentIconButtonSize = 'sm' | 'md' | 'lg'

export interface ComponentIconButtonProps extends Omit<ComponentPropsWithRef<'button'>, 'children'> {
  /** Obligatorio: describe la acción para lectores de pantalla. */
  'aria-label': string
  icon: ReactNode
  variant?: ComponentIconButtonVariant
  size?: ComponentIconButtonSize
  round?: boolean
}
