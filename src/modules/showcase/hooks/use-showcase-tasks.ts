import { getErrorMessage } from '@core/utils'
import { useTaskMutations, useTasks, useTaskStats } from '@modules/tasks/hooks'
import type { Task } from '@modules/tasks/types'
import { groupTasks } from '@modules/tasks/utils'
import { useToast } from '@shared/hooks'

/** Conecta la demo de tareas con los hooks reales (servicios → mock → localStorage). */
export function useShowcaseTasks() {
  const toast = useToast()
  const { tasks, isLoading, error, status, reload } = useTasks()
  const stats = useTaskStats()
  const { toggleTask, deleteTask, duplicateTask } = useTaskMutations()

  const notifyError = (err: unknown) => toast({ message: getErrorMessage(err), tone: 'error' })

  const handleToggle = (task: Task, completed: boolean) => {
    toggleTask(task.id, completed).catch(notifyError)
  }

  const handleDuplicate = (task: Task) => {
    duplicateTask(task.id)
      .then(() => toast('Tarea duplicada'))
      .catch(notifyError)
  }

  const handleDelete = (task: Task) => {
    deleteTask(task.id)
      .then(() => toast({ message: 'Tarea eliminada', tone: 'default', icon: 'delete' }))
      .catch(notifyError)
  }

  return {
    groups: groupTasks(tasks, stats.todayKey),
    stats,
    isLoading,
    hasError: status === 'error',
    error,
    reload,
    handleToggle,
    handleDuplicate,
    handleDelete,
  }
}
