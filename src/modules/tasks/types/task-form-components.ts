import type { FormEvent, KeyboardEvent } from 'react'
import type { Task, TaskRepeat } from './task'
import type { TaskFormErrors, TaskFormMode, TaskFormSubtask, TaskFormValues } from './task-form'

export interface TaskEditorProps {
  mode: TaskFormMode
  task: Task | null
}

export interface TaskFormProps {
  mode: TaskFormMode
  values: TaskFormValues
  errors: TaskFormErrors
  todayKey: string
  isSubmitting: boolean
  subtaskDraft: string
  onFieldChange: <K extends keyof TaskFormValues>(key: K, value: TaskFormValues[K]) => void
  onSubtaskDraftChange: (value: string) => void
  onAddSubtask: () => void
  onToggleSubtask: (id: string) => void
  onRemoveSubtask: (id: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  onKeyDown: (event: KeyboardEvent<HTMLFormElement>) => void
  onCancel: () => void
}

export interface TaskDateFieldProps {
  dueDate: string
  dueTime: string
  todayKey: string
  error?: string
  onDateChange: (dateKey: string) => void
  onTimeChange: (time: string) => void
}

export interface TaskCategoryPickerProps {
  value: string | null
  onValueChange: (categoryId: string | null) => void
}

export interface TaskFormSubtasksProps {
  subtasks: TaskFormSubtask[]
  draft: string
  onDraftChange: (value: string) => void
  onAdd: () => void
  onToggle: (id: string) => void
  onRemove: (id: string) => void
}

export interface TaskFormOptionsProps {
  reminderEnabled: boolean
  reminder: number
  repeat: TaskRepeat
  onReminderEnabledChange: (enabled: boolean) => void
  onReminderChange: (minutes: number) => void
  onRepeatChange: (repeat: TaskRepeat) => void
}

