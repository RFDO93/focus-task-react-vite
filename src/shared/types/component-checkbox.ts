import type { ComponentPropsWithRef, ReactNode } from 'react'

export interface ComponentCheckboxProps extends Omit<ComponentPropsWithRef<'input'>, 'type'> {
  label?: ReactNode
  /** Tacha el label cuando está marcado (estado "completada"). */
  strikeLabel?: boolean
}
