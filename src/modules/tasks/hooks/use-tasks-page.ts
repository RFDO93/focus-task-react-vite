import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { generatePath, useLocation, useNavigate } from 'react-router'
import { MAP_ROUTE_PATH } from '@core/constants'
import { useNow } from '@core/hooks/use-now'
import { getErrorMessage, isTypingTarget, toDateKey } from '@core/utils'
import type { Task, TaskNavigationState } from '@modules/tasks/types'
import { countTasksByStatus, filterTasks, getWeekProgress, groupTasks } from '@modules/tasks/utils'
import { useToast } from '@shared/hooks'
import { useTaskListFilters } from './use-task-list-filters'
import { useTaskMutations } from './use-task-mutations'
import { useTasks } from './use-tasks'

/** Lista completa: filtros en la URL, grupos, contadores y acciones por tarea. */
export function useTasksPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const toast = useToast()
  const now = useNow()
  const todayKey = toDateKey(now)
  const { tasks, status, error, isLoading, reload } = useTasks()
  const { toggleTask, deleteTask } = useTaskMutations()
  const list = useTaskListFilters()
  const { filters } = list
  const searchRef = useRef<HTMLInputElement>(null)
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const baseParams = { category: filters.category ?? undefined, priority: filters.priority ?? undefined, q: filters.q }
  // Los contadores de las pills respetan categoría, prioridad y búsqueda, pero no el estado.
  const counts = countTasksByStatus(filterTasks(tasks, baseParams, todayKey), todayKey)
  const archivedTasks = tasks.filter((task) => task.archived)
  const groups = filters.archived
    ? []
    : groupTasks(filterTasks(tasks, { ...baseParams, status: filters.status, sort: filters.sort }, todayKey), todayKey, filters.sort)
  const archivedList = filters.archived
    ? filterTasks(archivedTasks, { ...baseParams, sort: filters.sort, includeArchived: true }, todayKey)
    : []
  const week = getWeekProgress(tasks, todayKey)

  const notifyError = (reason: unknown) => toast({ message: getErrorMessage(reason), tone: 'error' })

  const handleToggle = (task: Task, completed: boolean) => {
    toggleTask(task.id, completed).catch(notifyError)
  }

  const handleConfirmDelete = async () => {
    if (!taskToDelete) return
    setIsDeleting(true)
    try {
      await deleteTask(taskToDelete.id)
      toast({ message: 'Tarea eliminada', icon: 'delete' })
      setTaskToDelete(null)
    } catch (reason) {
      notifyError(reason)
    } finally {
      setIsDeleting(false)
    }
  }

  // «/» enfoca el buscador de la lista.
  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
    if (isTypingTarget(event.target) || document.querySelector('dialog[open]')) return
    event.preventDefault()
    searchRef.current?.focus()
  })

  useEffect(() => {
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return {
    todayKey,
    filters,
    hasFilters: list.hasFilters,
    searchValue: list.searchValue,
    searchRef,
    onSearchChange: list.onSearchChange,
    onSearchClear: list.onSearchClear,
    setStatus: list.setStatus,
    setCategory: list.setCategory,
    setPriority: list.setPriority,
    setSort: list.setSort,
    setArchived: list.setArchived,
    resetFilters: list.reset,
    counts,
    archivedCount: archivedTasks.length,
    activeCount: tasks.filter((task) => !task.archived && !task.completed).length,
    week,
    groups,
    archivedList,
    isEmpty: filters.archived ? archivedList.length === 0 : groups.length === 0,
    isLoading,
    error: status === 'error' ? error : null,
    reload: () => void reload(),
    handleToggle,
    // Guarda la URL del listado (con filtros) para que el detalle pueda volver a ella.
    handleOpen: (task: Task) =>
      navigate(generatePath(MAP_ROUTE_PATH.TASK_DETAIL, { id: task.id }), {
        state: { from: location.pathname + location.search } satisfies TaskNavigationState,
      }),
    handleEdit: (task: Task) => navigate(generatePath(MAP_ROUTE_PATH.TASK_EDIT, { id: task.id })),
    handleCreate: () => navigate(MAP_ROUTE_PATH.TASK_NEW),
    taskToDelete,
    isDeleting,
    requestDelete: (task: Task) => setTaskToDelete(task),
    cancelDelete: () => setTaskToDelete(null),
    confirmDelete: () => void handleConfirmDelete(),
  }
}
