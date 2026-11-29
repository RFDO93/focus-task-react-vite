import { cn } from '@core/utils'
import type { HomeProgressCardProps } from '@modules/home/types'
import { ComponentCard, ComponentIcon, ComponentProgressRing } from '@shared/components'
import { HomeEnergyMeter } from './home-energy-meter'

export function HomeProgressCard({ progress, streak, deltaVsYesterday, quote, energy }: HomeProgressCardProps) {
  return (
    <ComponentCard className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -top-16 -right-16 size-56 rounded-full bg-primary/5 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-12 -left-12 size-44 rounded-full bg-success/5 blur-2xl" />

      <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="flex items-center gap-4 sm:gap-6">
          <ComponentProgressRing
            value={progress.percent}
            size={96}
            caption="avance"
            aria-label={`Progreso de hoy: ${progress.percent}%`}
          />
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-surface-muted px-2.5 py-0.5 text-label-sm text-fg">
                <ComponentIcon name="local_fire_department" filled size="sm" className="text-priority-medium" /> {streak} {streak === 1 ? 'día' : 'días'} en racha
              </span>
              {deltaVsYesterday !== null && (
                <span
                  className={cn(
                    'flex items-center gap-0.5 text-label-sm',
                    deltaVsYesterday >= 0 ? 'text-success' : 'text-priority-medium-text',
                  )}
                >
                  <ComponentIcon name={deltaVsYesterday >= 0 ? 'trending_up' : 'trending_down'} size="sm" />
                  {deltaVsYesterday >= 0 ? '+' : ''}
                  {deltaVsYesterday}% vs ayer
                </span>
              )}
            </div>
            <h2 className="mt-1 text-headline-sm text-fg">
              {progress.total === 0
                ? 'Aún no hay tareas para hoy'
                : `${progress.completed} de ${progress.total} tareas logradas`}
            </h2>
            <p className="max-w-sm text-body-sm text-muted">«{quote}»</p>
          </div>
        </div>
        <HomeEnergyMeter energy={energy} />
      </div>
    </ComponentCard>
  )
}
