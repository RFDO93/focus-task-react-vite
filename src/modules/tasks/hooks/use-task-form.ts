import { useRef, useState } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'
import { generatePath, useBlocker, useNavigate } from 'react-router'
import { MAP_ROUTE_PATH } from '@core/constants'
import { useNow } from '@core/hooks/use-now'
import { createId, getErrorMessage, toDateKey } from '@core/utils'
import type { Task, TaskFormErrors, TaskFormMode, TaskFormValues } from '@modules/tasks/types'
import {
  buildPreviewTask,
  buildTaskFormValues,
  moveSubtask,
  toCreateTaskRequest,
  toUpdateTaskRequest,
  validateTaskForm,
} from '@modules/tasks/utils'
import { useToast } from '@shared/hooks'
import { useTaskMutations } from './use-task-mutations'

/** Estado, validación y guardado del formulario de tarea. Bloquea la navegación si hay cambios sin guardar. */
export function useTaskForm(mode: TaskFormMode, task: Task | null) {
  const navigate = useNavigate()
  const toast = useToast()
  const now = useNow()
  const todayKey = toDateKey(now)
  const { createTask, updateTask } = useTaskMutations()

  const [initialValues] = useState(() => buildTaskFormValues(task, todayKey))
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState<TaskFormErrors>({})
  const [subtaskDraft, setSubtaskDraft] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  // Tras guardar se navega sin pedir confirmación.
  const allowLeave = useRef(false)

  const isDirty = JSON.stringify(values) !== JSON.stringify(initialValues) || subtaskDraft.trim() !== ''

  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      !allowLeave.current && isDirty && currentLocation.pathname !== nextLocation.pathname,
  )

  const onFieldChange = <K extends keyof TaskFormValues>(key: K, value: TaskFormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }))
    if (key === 'title' || key === 'dueDate') setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const onAddSubtask = () => {
    const title = subtaskDraft.trim()
    if (!title) return
    setValues((current) => ({ ...current, subtasks: [...current.subtasks, { id: createId(), title, completed: false, note: '' }] }))
    setSubtaskDraft('')
  }

  const onToggleSubtask = (id: string) =>
    setValues((current) => ({
      ...current,
      subtasks: current.subtasks.map((subtask) =>
        subtask.id === id ? { ...subtask, completed: !subtask.completed } : subtask,
      ),
    }))

  const onSubtaskNoteChange = (id: string, note: string) =>
    setValues((current) => ({
      ...current,
      subtasks: current.subtasks.map((subtask) => (subtask.id === id ? { ...subtask, note } : subtask)),
    }))

  const onRenameSubtask = (id: string, title: string) => {
    const trimmed = title.trim()
    if (!trimmed) return
    setValues((current) => ({
      ...current,
      subtasks: current.subtasks.map((subtask) => (subtask.id === id ? { ...subtask, title: trimmed } : subtask)),
    }))
  }

  const onReorderSubtasks = (activeId: string, overId: string) =>
    setValues((current) => ({ ...current, subtasks: moveSubtask(current.subtasks, activeId, overId) }))

  const onRemoveSubtask = (id: string) =>
    setValues((current) => ({ ...current, subtasks: current.subtasks.filter((subtask) => subtask.id !== id) }))

  const leaveTo = (path: string) => {
    allowLeave.current = true
    navigate(path, { replace: true })
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    // Una subtarea escrita pero no añadida también se guarda.
    const draft = subtaskDraft.trim()
    const toSave: TaskFormValues = draft
      ? { ...values, subtasks: [...values.subtasks, { id: createId(), title: draft, completed: false, note: '' }] }
      : values

    const nextErrors = validateTaskForm(toSave, mode, todayKey)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      event.currentTarget.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      return
    }

    setIsSubmitting(true)
    try {
      const saved =
        mode === 'create' || !task
          ? await createTask(toCreateTaskRequest(toSave))
          : await updateTask(task.id, toUpdateTaskRequest(toSave))
      toast({
        message: mode === 'create' ? 'Tarea creada' : 'Tarea actualizada en almacenamiento local',
        tone: 'success',
        icon: 'cloud_done',
      })
      leaveTo(generatePath(MAP_ROUTE_PATH.TASK_DETAIL, { id: saved.id }))
    } catch (reason) {
      toast({ message: getErrorMessage(reason), tone: 'error' })
    } finally {
      setIsSubmitting(false)
    }
  }

  /** ⌘/Ctrl + Enter guarda desde cualquier campo. */
  const onKeyDown = (event: KeyboardEvent<HTMLFormElement>) => {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault()
      event.currentTarget.requestSubmit()
    }
  }

  const onCancel = () => {
    if (task) navigate(generatePath(MAP_ROUTE_PATH.TASK_DETAIL, { id: task.id }))
    else navigate(MAP_ROUTE_PATH.HOME)
  }

  return {
    values,
    errors,
    todayKey,
    now,
    isSubmitting,
    subtaskDraft,
    previewTask: buildPreviewTask(values, task, now.toISOString()),
    onFieldChange,
    onSubtaskDraftChange: setSubtaskDraft,
    onAddSubtask,
    onToggleSubtask,
    onRemoveSubtask,
    onRenameSubtask,
    onReorderSubtasks,
    onSubtaskNoteChange,
    onSubmit: (event: FormEvent<HTMLFormElement>) => void onSubmit(event),
    onKeyDown,
    onCancel,
    leaveDialogOpen: blocker.state === 'blocked',
    stay: () => blocker.reset?.(),
    leave: () => blocker.proceed?.(),
  }
}
