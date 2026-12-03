import { useSettings } from '@core/hooks/use-settings'
import { feedback } from '@core/lib'
import { tasksStore } from '@core/store'
import {
  createTask as createTaskService,
  deleteTask as deleteTaskService,
  duplicateTask as duplicateTaskService,
  updateTask as updateTaskService,
} from '@modules/tasks/services'
import type { CreateTaskRequest, Observation, Task, UpdateTaskRequest } from '@modules/tasks/types'
import { applyTaskChanges, moveSubtask } from '@modules/tasks/utils'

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

function updateSubtaskNote(taskId: string, subtaskId: string, note: string) {
  const task = tasksStore.getState().tasks.find((item) => item.id === taskId)
  if (!task) return Promise.reject(new Error('La tarea no existe'))
  const subtasks = task.subtasks.map((subtask) => (subtask.id === subtaskId ? { ...subtask, note: note.trim() } : subtask))
  return updateTask(taskId, { subtasks })
}

function renameSubtask(taskId: string, subtaskId: string, title: string) {
  const task = tasksStore.getState().tasks.find((item) => item.id === taskId)
  if (!task) return Promise.reject(new Error('La tarea no existe'))
  const subtasks = task.subtasks.map((subtask) =>
    subtask.id === subtaskId ? { ...subtask, title: title.trim() } : subtask,
  )
  return updateTask(taskId, { subtasks })
}

function reorderSubtasks(taskId: string, activeId: string, overId: string) {
  const task = tasksStore.getState().tasks.find((item) => item.id === taskId)
  if (!task) return Promise.reject(new Error('La tarea no existe'))
  return updateTask(taskId, { subtasks: moveSubtask(task.subtasks, activeId, overId) })
}

/** Elimina una subtarea; devuelve también el array anterior para poder deshacer. */
async function deleteSubtask(taskId: string, subtaskId: string) {
  const task = tasksStore.getState().tasks.find((item) => item.id === taskId)
  if (!task) throw new Error('La tarea no existe')
  const previous = task.subtasks
  const updated = await updateTask(taskId, { subtasks: previous.filter((subtask) => subtask.id !== subtaskId) })
  return { task: updated, previous }
}

/**
 * Reescribe las observaciones de la tarea (`subtaskId` null) o de una de sus subtareas.
 */
function updateObservations(
  taskId: string,
  subtaskId: string | null,
  update: (observations: Observation[]) => Observation[],
) {
  const task = tasksStore.getState().tasks.find((item) => item.id === taskId)
  if (!task) return Promise.reject(new Error('La tarea no existe'))
  if (subtaskId === null) return updateTask(taskId, { observations: update(task.observations ?? []) })
  if (!task.subtasks.some((subtask) => subtask.id === subtaskId)) {
    return Promise.reject(new Error('La subtarea no existe'))
  }
  const subtasks = task.subtasks.map((subtask) =>
    subtask.id === subtaskId ? { ...subtask, observations: update(subtask.observations ?? []) } : subtask,
  )
  return updateTask(taskId, { subtasks })
}

function addObservation(taskId: string, subtaskId: string | null, text: string) {
  const observation: Observation = { id: crypto.randomUUID(), text: text.trim(), createdAt: new Date().toISOString() }
  return updateObservations(taskId, subtaskId, (observations) => [...observations, observation])
}

function editObservation(taskId: string, subtaskId: string | null, observationId: string, text: string) {
  return updateObservations(taskId, subtaskId, (observations) =>
    observations.map((item) => (item.id === observationId ? { ...item, text: text.trim() } : item)),
  )
}

function deleteObservation(taskId: string, subtaskId: string | null, observationId: string) {
  return updateObservations(taskId, subtaskId, (observations) => observations.filter((item) => item.id !== observationId))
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

  return {
    createTask,
    updateTask,
    toggleTask: toggleWithFeedback,
    archiveTask,
    toggleSubtask,
    updateSubtaskNote,
    renameSubtask,
    reorderSubtasks,
    deleteSubtask,
    addObservation,
    editObservation,
    deleteObservation,
    deleteTask,
    duplicateTask,
  }
}
