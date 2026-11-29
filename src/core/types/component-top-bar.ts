import type { Ref } from 'react'

export interface ComponentTopBarProps {
  searchRef: Ref<HTMLInputElement>
  onNotifications: () => void
  /** Abre el drawer de navegación en móvil. */
  onOpenMenu: () => void
  /** Ocupa todo el ancho (modo Zen, sin barra lateral). */
  fullWidth?: boolean
}
