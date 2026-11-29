import type { PendingReminder } from '@core/types'
import type { Task } from '@modules/tasks/types'
import { getReminderTime } from './util-get-reminder-time'

/** Recordatorios entre `now − graceMs` y `now + horizonMs`, ordenados por hora. */
export function getPendingReminders(tasks: readonly Task[], now: number, horizonMs: number, graceMs: number): PendingReminder[] {
  return tasks
    .map((task) => ({ task, fireAt: getReminderTime(task) }))
    .filter((item): item is PendingReminder => item.fireAt !== null && item.fireAt > now - graceMs && item.fireAt <= now + horizonMs)
    .sort((a, b) => a.fireAt - b.fireAt)
}
