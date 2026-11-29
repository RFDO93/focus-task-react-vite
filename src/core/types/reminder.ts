import type { Task } from '@modules/tasks/types'

export interface PendingReminder {
  task: Task
  /** Momento del aviso (ms desde epoch). */
  fireAt: number
}
