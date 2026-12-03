import type { ReactNode } from 'react'

export interface ComponentMenuItem {
  /** Clave estable dentro del menú. */
  id: string
  label: ReactNode
  /** Nombre del icono de Material Symbols. */
  icon?: string
  /** `danger` = acción destructiva (en rojo). */
  tone?: 'default' | 'danger'
  disabled?: boolean
  onSelect: () => void
}

export interface ComponentMenuProps {
  /** Obligatorio: describe el botón para lectores de pantalla (p. ej. «Acciones de la subtarea X»). */
  'aria-label': string
  items: ComponentMenuItem[]
  /** Icono del botón que abre el menú. Por defecto `more_vert`. */
  icon?: string
  /** Clases del botón que abre el menú. */
  className?: string
}
