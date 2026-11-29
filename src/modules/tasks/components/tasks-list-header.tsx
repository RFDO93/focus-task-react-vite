import type { TasksListHeaderProps } from '@modules/tasks/types'
import { ComponentProgressRing } from '@shared/components'

export function TasksListHeader({ activeCount, weekPercent, weekCompleted }: TasksListHeaderProps) {
  return (
    <header className="flex flex-col justify-between gap-4 pt-2 md:flex-row md:items-end">
      <div className="flex flex-col gap-1">
        <p className="flex items-center gap-2 text-label-sm">
          <span className="tracking-wider text-primary uppercase">Gestión Central</span>
          <span aria-hidden className="size-1.5 rounded-full bg-border-strong" />
          <span className="text-muted">Guardado local</span>
        </p>
        <div className="flex flex-wrap items-baseline gap-2">
          <h1 className="text-headline-lg text-fg">Todas las Tareas</h1>
          <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-label-md text-primary tabular-nums">
            {activeCount} {activeCount === 1 ? 'activa' : 'activas'}
          </span>
        </div>
        <p className="max-w-xl text-body-md text-muted">
          Visualiza, prioriza y categoriza tus responsabilidades en un espacio unificado sin distracciones.
        </p>
      </div>

      <div className="flex items-center gap-4 self-start rounded-xl bg-surface p-2 pr-4 shadow-tier1 md:self-auto">
        <ComponentProgressRing value={weekPercent} size={48} strokeWidth={5} aria-label={`Semana productiva: ${weekPercent}%`}>
          <span className="text-label-sm text-fg tabular-nums">{weekPercent}%</span>
        </ComponentProgressRing>
        <div className="flex flex-col">
          <span className="text-label-md text-fg">Semana productiva</span>
          <span className="text-body-sm text-muted">
            {weekCompleted} {weekCompleted === 1 ? 'tarea resuelta' : 'tareas resueltas'}
          </span>
        </div>
      </div>
    </header>
  )
}
