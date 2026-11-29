import type { NavItem } from './nav-item'

export interface ComponentBottomNavProps {
  onNewTask: () => void
}

export interface ComponentBottomNavLinkProps {
  item: NavItem
}
