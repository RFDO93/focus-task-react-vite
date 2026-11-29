import type { KeyboardShortcut } from '@modules/settings/types'

export const LIST_KEYBOARD_SHORTCUT: readonly KeyboardShortcut[] = [
  { label: 'Crear nueva tarea', keys: 'N' },
  { label: 'Búsqueda universal', keys: '⌘ / Ctrl + K' },
  { label: 'Buscar en la lista de tareas', keys: '/' },
  { label: 'Alternar modo Zen', keys: 'Z' },
  { label: 'Marcar la tarea con foco', keys: 'Espacio' },
  { label: 'Guardar el formulario de tarea', keys: '⌘ / Ctrl + Enter' },
  { label: 'Cerrar diálogos y limpiar búsquedas', keys: 'Esc' },
]
