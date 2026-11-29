import { useState } from 'react'
import { generatePath, useNavigate, useOutletContext } from 'react-router'
import { MAP_ROUTE_PATH } from '@core/constants'
import type { LayoutOutletContext } from '@core/types'
import { addDays, formatLongDate, getErrorMessage, toDateKey } from '@core/utils'
import { LIST_FOCUS_QUOTE } from '@modules/home/constants'
import type { HomeTaskFilter, HomeTaskSort } from '@modules/home/types'
import {
  countHomeTasks,
  filterHomeTasks,
  getGreeting,
  getHomeEnergy,
  isUrgentTask,
  pendingFirst,
  pickDailyItem,
  selectTodayTasks,
} from '@modules/home/utils'
import { useTaskMutations, useTasks } from '@modules/tasks/hooks'
import type { Task } from '@modules/tasks/types'
import { getTaskProgress, getTaskStreak, getWeeklyStats, sortTasks } from '@modules/tasks/utils'
import { useToast } from '@shared/hooks'

/** Datos y acciones de la pantalla Inicio. */
export function useHomePage() {
  const navigate = useNavigate()
  const toast = useToast()
  const { zenMode, toggleZen } = useOutletContext<LayoutOutletContext>()
  const { tasks, status, error, isLoading, reload } = useTasks()
  const { toggleTask, updateTask } = useTaskMutations()
  const [filter, setFilter] = useState<HomeTaskFilter>('all')
  const [sort, setSort] = useState<HomeTaskSort>('priority-desc')
  const [quickAddOpen, setQuickAddOpen] = useState(false)

  const now = new Date()
  const todayKey = toDateKey(now)
  const todayTasks = selectTodayTasks(tasks, todayKey)
  // Modo Zen: solo lo urgente (alta prioridad o vencido) y pendiente.
  const scopedTasks = zenMode ? todayTasks.filter((task) => isUrgentTask(task, todayKey)) : todayTasks
  const visibleTasks = pendingFirst(sortTasks(filterHomeTasks(scopedTasks, filter), sort))

  const progress = getTaskProgress(tasks, todayKey)
  const yesterday = getTaskProgress(tasks, addDays(todayKey, -1))

  const notifyError = (reason: unknown) => toast({ message: getErrorMessage(reason), tone: 'error' })

  const handleToggle = (task: Task, completed: boolean) => {
    toggleTask(task.id, completed).catch(notifyError)
  }

  const handleSnooze = (task: Task) => {
    const previousDueDate = task.dueDate
    updateTask(task.id, { dueDate: addDays(todayKey, 1) })
      .then(() =>
        toast({
          message: 'Tarea pospuesta a mañana',
          icon: 'snooze',
          action: {
            label: 'Deshacer',
            onClick: () => void updateTask(task.id, { dueDate: previousDueDate }).catch(notifyError),
          },
        }),
      )
      .catch(notifyError)
  }

  const handleOpen = (task: Task) => navigate(generatePath(MAP_ROUTE_PATH.TASK_DETAIL, { id: task.id }))

  return {
    todayKey,
    greeting: getGreeting(now),
    dateLabel: formatLongDate(now),
    remaining: countHomeTasks(todayTasks).pending,
    zenMode,
    toggleZen,
    progress,
    deltaVsYesterday: yesterday.total > 0 ? progress.percent - yesterday.percent : null,
    streak: getTaskStreak(tasks, todayKey),
    energy: getHomeEnergy(todayTasks),
    quote: pickDailyItem(LIST_FOCUS_QUOTE, todayKey),
    weekly: getWeeklyStats(tasks, todayKey),
    filter,
    setFilter,
    sort,
    setSort,
    counts: countHomeTasks(scopedTasks),
    visibleTasks,
    isEmpty: todayTasks.length === 0,
    isLoading,
    error: status === 'error' ? error : null,
    reload: () => void reload(),
    handleToggle,
    handleSnooze,
    handleOpen,
    quickAddOpen,
    openQuickAdd: () => setQuickAddOpen(true),
    closeQuickAdd: () => setQuickAddOpen(false),
  }
}
