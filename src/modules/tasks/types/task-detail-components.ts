import type { ReactNode } from 'react'
import type { Observation, Subtask, Task } from './task'

/** Callbacks de observaciones; `subtaskId` null = observaciones de la tarea. Resuelven a `true` si se guardó. */
export interface TaskObservationHandlers {
  onObservationAdd?: (subtaskId: string | null, text: string) => Promise<boolean>
  onObservationEdit?: (subtaskId: string | null, observationId: string, text: string) => Promise<boolean>
  onObservationDelete?: (subtaskId: string | null, observationId: string) => Promise<boolean>
}

export interface TaskObservationListProps {
  observations: Observation[]
  now: Date
  readOnly?: boolean
  /** Versión reducida para usar dentro de una subtarea. */
  compact?: boolean
  /** Nombre de la tarea o subtarea, para las etiquetas accesibles. */
  ownerLabel: string
  onAdd?: (text: string) => Promise<boolean>
  onEdit?: (observationId: string, text: string) => Promise<boolean>
  onDelete?: (observationId: string) => Promise<boolean>
}

export interface TaskDetailCardProps extends TaskObservationHandlers {
  task: Task
  todayKey: string
  now: Date
  /** Vista previa del formulario: sin acciones y con los checks desactivados. */
  readOnly?: boolean
  onToggle?: (completed: boolean) => void
  onToggleSubtask?: (subtaskId: string) => void
  onSubtaskNoteSave?: (subtaskId: string, note: string) => Promise<boolean>
  onSubtaskTitleSave?: (subtaskId: string, title: string) => Promise<boolean>
  onSubtaskReorder?: (activeId: string, overId: string) => void
  onSubtaskDelete?: (subtaskId: string) => Promise<boolean>
  onDuplicate?: () => void
  onRequestDelete?: () => void
  editHref?: string
}

export interface TaskMetricsStripProps {
  task: Task
  now: Date
  todayKey: string
}

export interface TaskSubtaskChecklistProps extends TaskObservationHandlers {
  subtasks: Subtask[]
  now: Date
  readOnly?: boolean
  onToggle?: (subtaskId: string) => void
  onNoteSave?: (subtaskId: string, note: string) => Promise<boolean>
  onTitleSave?: (subtaskId: string, title: string) => Promise<boolean>
  onReorder?: (activeId: string, overId: string) => void
  onDelete?: (subtaskId: string) => Promise<boolean>
}

export interface TaskSubtaskItemProps extends TaskObservationHandlers {
  subtask: Subtask
  now: Date
  readOnly: boolean
  /** Asa de arrastre que pinta la lista reordenable; null si no se puede reordenar. */
  dragHandle?: ReactNode
  onToggle?: (subtaskId: string) => void
  onNoteSave?: (subtaskId: string, note: string) => Promise<boolean>
  onTitleSave?: (subtaskId: string, title: string) => Promise<boolean>
  onDelete?: (subtaskId: string) => Promise<boolean>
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
  /** Si existe, muestra el enlace «Volver al listado» hacia esta ruta. */
  backHref?: string
}

/** Estado de navegación al abrir una tarea desde el listado: la URL del listado con sus filtros. */
export interface TaskNavigationState {
  from?: string
}

export interface TaskPageStatusProps {
  isLoading: boolean
  isNotFound: boolean
  error: string | null
  onRetry: () => void
}
