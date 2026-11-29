import type { NavItem } from '@core/types'
import { MAP_ROUTE_PATH } from './map-route-path'

export const LIST_NAV_ITEM: readonly NavItem[] = [
  { to: MAP_ROUTE_PATH.HOME, label: 'Hoy', shortLabel: 'Hoy', icon: 'wb_sunny', end: true, count: 'today' },
  { to: MAP_ROUTE_PATH.TASKS, label: 'Todas las Tareas', shortLabel: 'Tareas', icon: 'check_circle', count: 'pending' },
  { to: MAP_ROUTE_PATH.CATEGORIES, label: 'Categorías', shortLabel: 'Categorías', icon: 'category' },
  { to: MAP_ROUTE_PATH.SETTINGS, label: 'Ajustes', shortLabel: 'Ajustes', icon: 'settings' },
]
