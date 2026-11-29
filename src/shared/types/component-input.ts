import type { ComponentPropsWithRef, ReactNode } from 'react'
import type { ComponentFieldMessages } from './component-field'

export interface ComponentInputProps extends ComponentPropsWithRef<'input'>, ComponentFieldMessages {
  leftIcon?: ReactNode
  /** Contenido interactivo a la derecha dentro del campo (p. ej. mostrar/ocultar contraseña). */
  rightSlot?: ReactNode
  containerClassName?: string
}
