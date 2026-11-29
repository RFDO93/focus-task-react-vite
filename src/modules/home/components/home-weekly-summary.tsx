import { cn } from '@core/utils'
import { LIST_WEEKDAY_NAME } from '@modules/home/constants'
import type { HomeWeeklySummaryProps } from '@modules/home/types'
import { getWeeklySummary } from '@modules/home/utils'
import { ComponentCard, ComponentIcon } from '@shared/components'

export function HomeWeeklySummary({ days }: HomeWeeklySummaryProps) {
  const summary = getWeeklySummary(days)
  const bestIndex = summary.bestDay ? days.indexOf(summary.bestDay) : -1

  return (
    <ComponentCard className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-headline-sm text-fg">
          <ComponentIcon name="bar_chart" className="text-primary" />
          Resumen Semanal
        </h2>
        <span className="rounded-full bg-primary-soft px-2 py-0.5 text-label-sm text-primary tabular-nums">
          {summary.completed}/{summary.total} tareas
        </span>
      </div>
      <p className="text-body-sm text-muted">
        {bestIndex >= 0
          ? `Tu mejor día de la semana es el ${LIST_WEEKDAY_NAME[bestIndex]}, con ${summary.bestDay?.completed} completadas.`
          : 'Completa tu primera tarea para empezar a ver tu ritmo semanal.'}
      </p>

      <ol className="flex h-36 items-end justify-between gap-2 px-2 pt-4" aria-label="Tareas completadas por día">
        {days.map((day, index) => {
          const height = day.isFuture ? 12 : Math.max(8, Math.round((day.total / summary.maxTotal) * 100))
          const fill = day.total > 0 ? Math.round((day.completed / day.total) * 100) : 0
          return (
            <li
              key={day.dateKey}
              className={cn('flex h-full flex-1 flex-col items-center justify-end gap-1.5', day.isFuture && 'opacity-50')}
            >
              <span className={cn('text-label-sm tabular-nums', day.isToday ? 'text-primary' : 'text-subtle')}>
                {day.isFuture ? '–' : day.isToday ? `${day.completed}/${day.total}` : day.completed}
              </span>
              <div
                className={cn(
                  'relative flex w-full max-w-7 flex-col justify-end overflow-hidden rounded-t-lg',
                  day.isToday ? 'bg-primary/25' : 'bg-surface-muted',
                )}
                style={{ height: `${height}%` }}
              >
                <div
                  className={cn('w-full rounded-t-lg', day.isToday ? 'bg-primary' : 'bg-primary/40')}
                  style={{ height: `${fill}%` }}
                />
              </div>
              <span className={cn('text-label-sm', day.isToday ? 'text-primary' : 'text-muted')}>
                <span aria-hidden>{day.label}</span>
                <span className="sr-only">
                  {LIST_WEEKDAY_NAME[index]}: {day.completed} de {day.total} completadas
                </span>
              </span>
            </li>
          )
        })}
      </ol>

      <div className="flex items-center justify-between rounded-xl bg-surface-muted p-2.5 text-label-sm text-muted">
        <span className="flex items-center gap-1">
          <ComponentIcon name="verified" size="sm" className="text-primary" /> Objetivo semanal
        </span>
        <span className="text-fg">{summary.percent}% alcanzado</span>
      </div>
    </ComponentCard>
  )
}
