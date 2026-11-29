import { useSyncExternalStore } from 'react'
import { createStore } from '@core/lib'
import type { TasksState } from '@core/types'

/** Caché global de tareas. Solo la escriben los hooks de `modules/tasks/hooks`. */
export const tasksStore = createStore<TasksState>({ status: 'idle', tasks: [], error: null })

export function useStoreTasks(): TasksState {
  return useSyncExternalStore(tasksStore.subscribe, tasksStore.getState)
}
