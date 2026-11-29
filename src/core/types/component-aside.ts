import type { NavCounts } from './nav-item'

export interface ComponentAsideProps {
  counts: NavCounts
  /** Oculta el aside fijo de escritorio (modo Zen). */
  hidden?: boolean
  /** Estado del drawer móvil. */
  open: boolean
  onClose: () => void
}
