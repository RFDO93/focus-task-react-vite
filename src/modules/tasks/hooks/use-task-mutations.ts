import { useSettings } from '@core/hooks/use-settings'
import { feedback } from '@core/lib'
import { tasksStore } from '@core/store'
import {
  createTask as createTaskService,
  deleteTask as deleteTaskService,
  duplicateTask as duplicateTaskService,
  updateTask as updateTaskService,
} from '@modules/tasks/services'
import type { CreateTaskRequest, Task, UpdateTaskRequest } from '@modules/tasks/types'
import { applyTaskChanges } from '@modules/tasks/utils'

function setTasks(update: (tasks: Task[]) => Task[]) {
  tasksStore.setState((state) => ({ ...state, tasks: update(state.tasks) }))
}

function replaceTask(task: Task) {
  setTasks((tasks) => tasks.map((item) => (item.id === task.id ? task : item)))
}

/**
 * Aplica el cambio en la caché antes de que responda el servicio y lo revierte si falla.
 * El error se relanza para que la UI lo muestre.
 */
async function optimistic<T>(apply: (tasks: Task[]) => Task[], request: () => Promise<T>): Promise<T> {
  const previous = tasksStore.getState().tasks
  setTasks(apply)
  try {
    return await request()
  } catch (error) {
    setTasks(() => previous)
    throw error
  }
}

async function createTask(input: CreateTaskRequest): Promise<Task> {
  const task = await createTaskService(input)
  setTasks((tasks) => [task, ...tasks])
  return task
}

async function updateTask(id: string, changes: UpdateTaskRequest): Promise<Task> {
  const now = new Date().toISOString()
  const task = await optimistic(
    (tasks) => tasks.map((item) => (item.id === id ? applyTaskChanges(item, changes, now) : item)),
    () => updateTaskService(id, changes),
  )
  replaceTask(task)
  return task
}

function toggleTask(id: string, completed: boolean) {
  return updateTask(id, { completed })
}

function archiveTask(id: string, archived = true) {
  return updateTask(id, { archived })
}

function toggleSubtask(taskId: string, subtaskId: string) {
  const task = tasksStore.getState().tasks.find((item) => item.id === taskId)
  if (!task) return Promise.reject(new Error('La tarea no existe'))
  const subtasks = task.subtasks.map((subtask) =>
    subtask.id === subtaskId ? { ...subtask, completed: !subtask.completed } : subtask,
  )
  return updateTask(taskId, { subtasks })
}

function deleteTask(id: string): Promise<void> {
  return optimistic((tasks) => tasks.filter((item) => item.id !== id), () => deleteTaskService(id))
}

async function duplicateTask(id: string): Promise<Task> {
  const copy = await duplicateTaskService(id)
  setTasks((tasks) => {
    const index = tasks.findIndex((item) => item.id === id)
    return index === -1 ? [copy, ...tasks] : [...tasks.slice(0, index + 1), copy, ...tasks.slice(index + 1)]
  })
  return copy
}

/**
 * Operaciones de escritura sobre tareas (servicio + caché).
 * Al completar una tarea suena el chime y/o vibra según las preferencias de Ajustes.
 */
export function useTaskMutations() {
  const { settings } = useSettings()

  const toggleWithFeedback = (id: string, completed: boolean) => {
    if (completed) {
      if (settings.sound) feedback.chime()
      if (settings.haptics) feedback.vibrate(15)
    }
    return toggleTask(id, completed)
  }

  return { createTask, updateTask, toggleTask: toggleWithFeedback, archiveTask, toggleSubtask, deleteTask, duplicateTask }
}
