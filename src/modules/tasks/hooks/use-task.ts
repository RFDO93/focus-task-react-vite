import { useTasks } from './use-tasks'

/** Una tarea por id desde la caché global. */
export function useTask(id: string | undefined) {
  const { tasks, status, error, isLoading, reload } = useTasks()
  const task = id ? (tasks.find((item) => item.id === id) ?? null) : null

  return { task, status, error, isLoading, isNotFound: status === 'ready' && !task, reload }
}
