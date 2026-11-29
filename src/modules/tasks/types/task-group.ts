import type { Task } from './task'

export type TaskGroupKey = 'overdue' | 'today' | 'this-week' | 'later' | 'someday' | 'completed'

export interface TaskGroup {
  key: TaskGroupKey
  tasks: Task[]
}
