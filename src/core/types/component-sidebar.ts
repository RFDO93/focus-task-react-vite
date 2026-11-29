import type { NavCounts, NavItem } from './nav-item'

export interface ComponentSidebarProps {
  counts: NavCounts
  hidden?: boolean
}

export interface ComponentSidebarLinkProps {
  item: NavItem
  count?: number
}
