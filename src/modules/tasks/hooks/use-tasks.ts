import { useEffect } from 'react'
import { tasksStore, useStoreTasks } from '@core/store'
import { getErrorMessage } from '@core/utils'
import { getTasks } from '@modules/tasks/services'

let inFlight: Promise<void> | null = null

/** Carga (o recarga) todas las tareas en la caché global. Deduplica peticiones simultáneas. */
function loadTasks(): Promise<void> {
  if (inFlight) return inFlight

  tasksStore.setState((state) => ({
    ...state,
    // Si ya había datos, se refresca en segundo plano sin volver a "loading".
    status: state.status === 'ready' ? 'ready' : 'loading',
    error: null,
  }))

  inFlight = getTasks({ includeArchived: true })
    .then((tasks) => tasksStore.setState((state) => ({ ...state, status: 'ready', tasks, error: null })))
    .catch((error: unknown) =>
      tasksStore.setState((state) => ({
        ...state,
        status: state.status === 'ready' ? 'ready' : 'error',
        error: getErrorMessage(error),
      })),
    )
    .finally(() => {
      inFlight = null
    })

  return inFlight
}

/** Tareas de la caché global; las pide al servicio la primera vez. */
export function useTasks() {
  const state = useStoreTasks()

  useEffect(() => {
    if (tasksStore.getState().status === 'idle') void loadTasks()
  }, [])

  return {
    tasks: state.tasks,
    status: state.status,
    error: state.error,
    isLoading: state.status === 'idle' || state.status === 'loading',
    reload: loadTasks,
  }
}
