import type { Task } from '@modules/tasks/types'
import type { AsyncStatus } from './async-status'

export interface TasksState {
  status: AsyncStatus
  /** Incluye las archivadas; las utilidades de filtrado las excluyen. */
  tasks: Task[]
  error: string | null
}
