import type { ComponentPropsWithRef } from 'react'
import type { ComponentFieldMessages } from './component-field'

export interface ComponentTextareaProps
  extends ComponentPropsWithRef<'textarea'>,
    ComponentFieldMessages {
  containerClassName?: string
}
