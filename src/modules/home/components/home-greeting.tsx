import { cn } from '@core/utils'
import type { HomeGreetingProps } from '@modules/home/types'
import { ComponentButton, ComponentIcon } from '@shared/components'

export function HomeGreeting({ greeting, dateLabel, remaining, zenMode, onToggleZen }: HomeGreetingProps) {
  return (
    <header className="flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-end">
      <div className="flex flex-col gap-1">
        <p className="flex items-center gap-2 text-label-sm">
          <span className="tracking-wider text-primary uppercase">Espacio Personal</span>
          <span aria-hidden className="size-1.5 rounded-full bg-border-strong" />
          <span className="flex items-center gap-1 text-muted">
            <ComponentIcon name="eco" size="sm" className="text-success" />
            {zenMode ? 'Modo Zen' : 'Ritmo Óptimo'}
          </span>
        </p>
        <h1 className="text-headline-lg text-fg">{greeting}</h1>
        <p className="text-body-md text-muted">
          {dateLabel}
          <span aria-hidden className="mx-1 text-subtle">
            •
          </span>
          {remaining === 0
            ? 'No te quedan tareas pendientes para hoy.'
            : `Tienes ${remaining} ${remaining === 1 ? 'foco de atención restante' : 'focos de atención restantes'} para hoy.`}
        </p>
      </div>
      <ComponentButton
        variant={zenMode ? 'primary' : 'secondary'}
        onClick={onToggleZen}
        aria-pressed={zenMode}
        aria-keyshortcuts="Z"
        leftIcon={<ComponentIcon name="filter_tilt_shift" className={cn(!zenMode && 'text-primary')} />}
        className="self-start sm:self-auto"
      >
        {zenMode ? 'Salir de Concentración' : 'Modo Concentración'}
      </ComponentButton>
    </header>
  )
}
