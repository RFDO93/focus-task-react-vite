import type { ComponentPropsWithRef, ReactNode } from 'react'

export interface ComponentSwitchProps
  extends Omit<ComponentPropsWithRef<'button'>, 'onChange' | 'role'> {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  label?: ReactNode
  description?: ReactNode
}
