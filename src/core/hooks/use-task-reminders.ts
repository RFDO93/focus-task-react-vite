import { useEffect } from 'react'
import { generatePath } from 'react-router'
import { MAP_ROUTE_PATH, REMINDER_GRACE_MS, REMINDER_HORIZON_MS } from '@core/constants'
import { notify, reminderLog } from '@core/lib'
import { toDateKey } from '@core/utils'
import { useTasks } from '@modules/tasks/hooks/use-tasks'
import { formatTaskDue, getPendingReminders } from '@modules/tasks/utils'
import { useSettings } from './use-settings'

/**
 * Programa las notificaciones de recordatorio mientras la app está abierta (o en segundo plano).
 * Sin backend no hay push: con la app cerrada, el aviso se muestra al volver a abrirla (hasta 1 h tarde).
 */
export function useTaskReminders() {
  const { tasks } = useTasks()
  const { settings } = useSettings()
  const enabled = settings.notifications && 'Notification' in window && Notification.permission === 'granted'

  useEffect(() => {
    if (!enabled) return
    const now = Date.now()
    const timers = getPendingReminders(tasks, now, REMINDER_HORIZON_MS, REMINDER_GRACE_MS).map(({ task, fireAt }) =>
      window.setTimeout(() => {
        const key = `${task.id}@${fireAt}`
        if (reminderLog.has(key)) return
        reminderLog.add(key)
        void notify(task.title, {
          body: `Vence ${formatTaskDue(task, toDateKey()).toLowerCase()}`,
          tag: key,
          icon: '/pwa-192x192.png',
          badge: '/pwa-64x64.png',
          data: { url: generatePath(MAP_ROUTE_PATH.TASK_DETAIL, { id: task.id }) },
        })
      }, Math.max(0, fireAt - now)),
    )
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [tasks, enabled])
}
