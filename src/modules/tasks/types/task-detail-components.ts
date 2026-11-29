import type { Subtask, Task } from './task'

export interface TaskDetailCardProps {
  task: Task
  todayKey: string
  now: Date
  /** Vista previa del formulario: sin acciones y con los checks desactivados. */
  readOnly?: boolean
  onToggle?: (completed: boolean) => void
  onToggleSubtask?: (subtaskId: string) => void
  onDuplicate?: () => void
  onRequestDelete?: () => void
  editHref?: string
}

export interface TaskMetricsStripProps {
  task: Task
  now: Date
  todayKey: string
}

export interface TaskSubtaskChecklistProps {
  subtasks: Subtask[]
  readOnly?: boolean
  onToggle?: (subtaskId: string) => void
}

export interface TaskDetailActionsProps {
  archived: boolean
  onArchive: () => void
  onRequestDelete: () => void
}

export interface TaskDeleteDialogProps {
  open: boolean
  taskTitle: string
  isDeleting: boolean
  onCancel: () => void
  onConfirm: () => void
}

export interface TaskLeaveDialogProps {
  open: boolean
  onStay: () => void
  onLeave: () => void
}

export interface TaskPageHeaderProps {
  title: string
  /** Si existe, muestra el selector Editar / Detalle. */
  taskId?: string
}

export interface TaskPageStatusProps {
  isLoading: boolean
  isNotFound: boolean
  error: string | null
  onRetry: () => void
}
