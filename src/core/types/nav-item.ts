/** Contador que acompaña a un enlace de navegación. */
export type NavCountKey = 'today' | 'pending'

export type NavCounts = Record<NavCountKey, number>

export interface NavItem {
  to: string
  label: string
  /** Etiqueta corta para la barra inferior en móvil. */
  shortLabel: string
  /** Nombre de Material Symbols. */
  icon: string
  /** Activo solo con coincidencia exacta (para `/`). */
  end?: boolean
  count?: NavCountKey
}
