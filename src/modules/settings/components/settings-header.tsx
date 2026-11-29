import { cn } from '@core/utils'
import type { SettingsHeaderProps } from '@modules/settings/types'
import { ComponentIcon } from '@shared/components'

export function SettingsHeader({ online, engineLabel }: SettingsHeaderProps) {
  return (
    <header className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div className="flex flex-col">
        <p className="mb-1 flex items-center gap-1 text-label-sm tracking-wider text-primary uppercase">
          <ComponentIcon name="tune" size="sm" /> Configuración del Sistema
        </p>
        <h1 className="text-headline-lg text-fg">Ajustes y Preferencias</h1>
        <p className="mt-1 text-body-md text-muted">
          Personaliza tu experiencia de organización diaria, almacenamiento local y ergonomía táctil.
        </p>
      </div>
      <div role="status" className="flex items-center gap-2 self-start rounded-xl bg-surface px-4 py-2 shadow-tier1 md:self-auto">
        <span className="relative flex size-2.5">
          <span className={cn('absolute inline-flex size-full animate-ping rounded-full opacity-75', online ? 'bg-success' : 'bg-priority-medium')} />
          <span className={cn('relative inline-flex size-2.5 rounded-full', online ? 'bg-success' : 'bg-priority-medium')} />
        </span>
        <span className="text-label-sm text-fg">Datos en {engineLabel}</span>
        <span aria-hidden className="text-subtle">
          /
        </span>
        <span className={cn('text-label-sm', online ? 'text-success' : 'text-priority-medium-text')}>
          {online ? 'En línea' : 'Sin conexión'}
        </span>
      </div>
    </header>
  )
}
