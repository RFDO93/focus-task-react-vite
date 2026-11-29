import type { HomeShortcut } from '@modules/home/types'

export const LIST_HOME_SHORTCUT: readonly HomeShortcut[] = [
  { label: 'Crear nueva tarea', keys: 'N' },
  { label: 'Búsqueda universal', keys: '⌘ + K' },
  { label: 'Marcar tarea con foco', keys: 'Espacio' },
  { label: 'Alternar vista Zen', keys: 'Z' },
]
