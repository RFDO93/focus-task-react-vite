import { cn } from '@core/utils'
import type { TaskMetricsStripProps, TaskTimeRemainingTone } from '@modules/tasks/types'
import { formatReminder, formatTaskDue, formatTimeRemaining } from '@modules/tasks/utils'
import { ComponentIcon } from '@shared/components'

const TONE_CLASS: Record<TaskTimeRemainingTone, string> = {
  neutral: 'text-fg',
  success: 'text-success',
  warning: 'text-priority-medium-text',
  danger: 'text-danger',
}

export function TaskMetricsStrip({ task, now, todayKey }: TaskMetricsStripProps) {
  const remaining = formatTimeRemaining(task, now)
  const metrics = [
    { icon: 'schedule', iconClass: 'text-primary', label: 'Límite', value: formatTaskDue(task, todayKey), valueClass: 'text-fg' },
    { icon: 'hourglass_bottom', iconClass: TONE_CLASS[remaining.tone], label: 'Tiempo restante', value: remaining.text, valueClass: TONE_CLASS[remaining.tone] },
    { icon: 'notifications_active', iconClass: 'text-priority-medium', label: 'Aviso PWA', value: formatReminder(task.reminder), valueClass: 'text-fg' },
  ]

  return (
    <dl className="grid grid-cols-1 gap-2 rounded-xl bg-surface-muted p-2 sm:grid-cols-3">
      {metrics.map((metric) => (
        <div key={metric.label} className="flex items-center gap-2 p-2">
          <span className={cn('flex rounded-lg bg-surface p-2', metric.iconClass)}>
            <ComponentIcon name={metric.icon} />
          </span>
          <div className="flex min-w-0 flex-col">
            <dt className="text-label-sm text-muted">{metric.label}</dt>
            <dd className={cn('truncate text-label-md', metric.valueClass)}>{metric.value}</dd>
          </div>
        </div>
      ))}
    </dl>
  )
}
