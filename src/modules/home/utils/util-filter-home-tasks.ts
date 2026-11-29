import type { HomeTaskFilter } from '@modules/home/types'
import type { Task } from '@modules/tasks/types'

export function filterHomeTasks(tasks: readonly Task[], filter: HomeTaskFilter): Task[] {
  if (filter === 'pending') return tasks.filter((task) => !task.completed)
  if (filter === 'completed') return tasks.filter((task) => task.completed)
  return [...tasks]
}
