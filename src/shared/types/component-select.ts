import type { ComponentPropsWithRef } from 'react'
import type { ComponentFieldMessages } from './component-field'

export interface ComponentSelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface ComponentSelectProps extends ComponentPropsWithRef<'select'>, ComponentFieldMessages {
  options?: ComponentSelectOption[]
  placeholder?: string
  containerClassName?: string
}
