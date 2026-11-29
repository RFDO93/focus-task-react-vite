import type { HomeTaskFilterCounts } from '@modules/home/types'
import type { Task } from '@modules/tasks/types'

export function countHomeTasks(tasks: readonly Task[]): HomeTaskFilterCounts {
  const completed = tasks.filter((task) => task.completed).length
  return { all: tasks.length, pending: tasks.length - completed, completed }
}
