import type { ComponentInputProps } from './component-input'

export type ComponentPasswordInputProps = Omit<ComponentInputProps, 'type' | 'leftIcon' | 'rightSlot'> & {
  /** Icono de Material Symbols a la izquierda (por defecto `key`). */
  icon?: string
}
