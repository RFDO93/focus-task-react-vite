import type { NavCounts, NavItem } from './nav-item'

export interface ComponentSidebarProps {
  counts: NavCounts
  hidden?: boolean
}

export interface ComponentSidebarContentProps {
  counts: NavCounts
  /** Se invoca al pulsar un enlace (p. ej. para cerrar el drawer móvil). */
  onNavigate?: () => void
}

export interface ComponentSidebarLinkProps {
  item: NavItem
  count?: number
  onNavigate?: () => void
}
