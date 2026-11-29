import { useState } from 'react'
import { generatePath, useNavigate, useParams } from 'react-router'
import { MAP_ROUTE_PATH } from '@core/constants'
import { useNow } from '@core/hooks/use-now'
import { getErrorMessage, toDateKey } from '@core/utils'
import { useToast } from '@shared/hooks'
import { useTask } from './use-task'
import { useTaskMutations } from './use-task-mutations'

/** Detalle de una tarea: carga por id y acciones (completar, subtareas, duplicar, archivar, eliminar). */
export function useTaskDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const now = useNow()
  const { task, isLoading, isNotFound, error, status, reload } = useTask(id)
  const { toggleTask, toggleSubtask, duplicateTask, archiveTask, deleteTask } = useTaskMutations()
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
    editHref: task ? generatePath(MAP_ROUTE_PATH.TASK_EDIT, { id: task.id }) : '',
    handleToggle,
    handleToggleSubtask,
    handleDuplicate,
    handleArchive,
    deleteOpen,
    isDeleting,
    openDelete: () => setDeleteOpen(true),
    closeDelete: () => setDeleteOpen(false),
    handleDelete: () => void handleDelete(),
  }
}
