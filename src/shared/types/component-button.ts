import type { ComponentPropsWithRef, ReactNode } from 'react'

export type ComponentButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ComponentButtonSize = 'sm' | 'md' | 'lg'

export interface ComponentButtonProps extends ComponentPropsWithRef<'button'> {
  variant?: ComponentButtonVariant
  size?: ComponentButtonSize
  leftIcon?: ReactNode
  rightIcon?: ReactNode
  loading?: boolean
  fullWidth?: boolean
}
