import { useState } from 'react'
import { generatePath, useLocation, useNavigate, useParams } from 'react-router'
import { MAP_ROUTE_PATH } from '@core/constants'
import { useNow } from '@core/hooks/use-now'
import { getErrorMessage, toDateKey } from '@core/utils'
import type { TaskNavigationState } from '@modules/tasks/types'
import { useToast } from '@shared/hooks'
import { useTask } from './use-task'
import { useTaskMutations } from './use-task-mutations'

/** Detalle de una tarea: carga por id y acciones (completar, subtareas, duplicar, archivar, eliminar). */
export function useTaskDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const toast = useToast()
  const now = useNow()
  const { task, isLoading, isNotFound, error, status, reload } = useTask(id)
  const {
    toggleTask,
    toggleSubtask,
    updateSubtaskNote,
    renameSubtask,
    reorderSubtasks,
    deleteSubtask,
    updateTask,
    addObservation,
    editObservation,
    deleteObservation,
    duplicateTask,
    archiveTask,
    deleteTask,
  } = useTaskMutations()
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const notifyError = (reason: unknown) => toast({ message: getErrorMessage(reason), tone: 'error' })

  const handleToggle = (completed: boolean) => {
    if (!task) return
    toggleTask(task.id, completed).catch(notifyError)
  }

  const handleToggleSubtask = (subtaskId: string) => {
    if (!task) return
    toggleSubtask(task.id, subtaskId).catch(notifyError)
  }

  /** Guarda la nota de una subtarea; resuelve a `true` si se guardó. */
  const handleSubtaskNoteSave = (subtaskId: string, note: string): Promise<boolean> => {
    if (!task) return Promise.resolve(false)
    return updateSubtaskNote(task.id, subtaskId, note)
      .then(() => {
        toast({ message: note.trim() ? 'Nota guardada' : 'Nota eliminada', icon: 'sticky_note_2' })
        return true
      })
      .catch((reason: unknown) => {
        notifyError(reason)
        return false
      })
  }

  /** Renombra una subtarea; resuelve a `true` si se guardó. */
  const handleSubtaskTitleSave = (subtaskId: string, title: string): Promise<boolean> => {
    if (!task) return Promise.resolve(false)
    return renameSubtask(task.id, subtaskId, title)
      .then(() => {
        toast({ message: 'Subtarea actualizada', icon: 'edit' })
        return true
      })
      .catch((reason: unknown) => {
        notifyError(reason)
        return false
      })
  }

  /** Guarda el nuevo orden al instante (optimista); si falla, vuelve al anterior y avisa. */
  const handleSubtaskReorder = (activeId: string, overId: string) => {
    if (!task) return
    reorderSubtasks(task.id, activeId, overId).catch(notifyError)
  }

  /** Elimina una subtarea con opción de deshacer; resuelve a `true` si se eliminó. */
  const handleSubtaskDelete = (subtaskId: string): Promise<boolean> => {
    if (!task) return Promise.resolve(false)
    const taskId = task.id
    return deleteSubtask(taskId, subtaskId)
      .then(({ previous }) => {
        toast({
          message: 'Subtarea eliminada',
          icon: 'delete',
          action: {
            label: 'Deshacer',
            onClick: () => void updateTask(taskId, { subtasks: previous }).catch(notifyError),
          },
        })
        return true
      })
      .catch((reason: unknown) => {
        notifyError(reason)
        return false
      })
  }

  /** Ejecuta una operación sobre observaciones con su toast; resuelve a `true` si se guardó. */
  const runObservation = (operation: (taskId: string) => Promise<unknown>, message: string): Promise<boolean> => {
    if (!task) return Promise.resolve(false)
    return operation(task.id)
      .then(() => {
        toast({ message, icon: 'forum' })
        return true
      })
      .catch((reason: unknown) => {
        notifyError(reason)
        return false
      })
  }

  /** `subtaskId` null = observaciones de la tarea. */
  const handleObservationAdd = (subtaskId: string | null, text: string) =>
    runObservation((taskId) => addObservation(taskId, subtaskId, text), 'Observación añadida')

  const handleObservationEdit = (subtaskId: string | null, observationId: string, text: string) =>
    runObservation((taskId) => editObservation(taskId, subtaskId, observationId, text), 'Observación guardada')

  const handleObservationDelete = (subtaskId: string | null, observationId: string) =>
    runObservation((taskId) => deleteObservation(taskId, subtaskId, observationId), 'Observación eliminada')

  const handleDuplicate = () => {
    if (!task) return
    duplicateTask(task.id)
      .then((copy) => {
        toast({ message: 'Tarea duplicada', icon: 'content_copy' })
        navigate(generatePath(MAP_ROUTE_PATH.TASK_DETAIL, { id: copy.id }))
      })
      .catch(notifyError)
  }

  const handleArchive = () => {
    if (!task) return
    const archived = !task.archived
    archiveTask(task.id, archived)
      .then(() =>
        toast({
          message: archived ? 'Tarea archivada' : 'Tarea restaurada',
          icon: archived ? 'inventory_2' : 'unarchive',
          action: archived
            ? { label: 'Deshacer', onClick: () => void archiveTask(task.id, false).catch(notifyError) }
            : undefined,
        }),
      )
      .catch(notifyError)
  }

  const handleDelete = async () => {
    if (!task) return
    setIsDeleting(true)
    try {
      await deleteTask(task.id)
      setDeleteOpen(false)
      toast({ message: 'Tarea eliminada', icon: 'delete' })
      navigate(MAP_ROUTE_PATH.TASKS, { replace: true })
    } catch (reason) {
      notifyError(reason)
    } finally {
      setIsDeleting(false)
    }
  }

  return {
    task,
    now,
    todayKey: toDateKey(now),
    isLoading,
    isNotFound,
    error: status === 'error' ? error : null,
    reload: () => void reload(),
    // Vuelve al listado con los filtros con los que se abrió la tarea, si los hay.
    listHref: (location.state as TaskNavigationState | null)?.from ?? MAP_ROUTE_PATH.TASKS,
    editHref: task ? generatePath(MAP_ROUTE_PATH.TASK_EDIT, { id: task.id }) : '',
    handleToggle,
    handleToggleSubtask,
    handleSubtaskNoteSave,
    handleSubtaskTitleSave,
    handleSubtaskReorder,
    handleSubtaskDelete,
    handleObservationAdd,
    handleObservationEdit,
    handleObservationDelete,
    handleDuplicate,
    handleArchive,
    deleteOpen,
    isDeleting,
    openDelete: () => setDeleteOpen(true),
    closeDelete: () => setDeleteOpen(false),
    handleDelete: () => void handleDelete(),
  }
}
