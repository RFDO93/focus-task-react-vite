import type { Ref } from 'react'

export interface ComponentTopBarProps {
  searchRef: Ref<HTMLInputElement>
  onNewTask: () => void
  onNotifications: () => void
  /** Ocupa todo el ancho (modo Zen, sin barra lateral). */
  fullWidth?: boolean
}
