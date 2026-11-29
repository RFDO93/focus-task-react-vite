import type { Task, TaskProgress } from '@modules/tasks/types'

export function getSubtaskProgress(task: Task): TaskProgress {
  const total = task.subtasks.length
  const completed = task.subtasks.filter((subtask) => subtask.completed).length
  return { completed, total, percent: total > 0 ? Math.round((completed / total) * 100) : 0 }
}
