import { arrayMove } from '@dnd-kit/sortable'

/** Mueve el elemento `activeId` a la posición de `overId`. Si alguno no existe, devuelve la lista sin cambios. */
export function moveSubtask<T extends { id: string }>(subtasks: T[], activeId: string, overId: string): T[] {
  const from = subtasks.findIndex((subtask) => subtask.id === activeId)
  const to = subtasks.findIndex((subtask) => subtask.id === overId)
  if (from === -1 || to === -1 || from === to) return subtasks
  return arrayMove(subtasks, from, to)
}
