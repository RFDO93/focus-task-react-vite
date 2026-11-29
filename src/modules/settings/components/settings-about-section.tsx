import { cn } from '@core/utils'
import type { SettingsAboutSectionProps } from '@modules/settings/types'
import { ComponentCard, ComponentIcon } from '@shared/components'
import { FOCUS_RING } from '@shared/constants'

export function SettingsAboutSection({ version, engineLabel, onOpenShortcuts }: SettingsAboutSectionProps) {
  const rows = [
    { label: 'Motor de persistencia', value: engineLabel, className: 'text-fg' },
    { label: 'Privacidad de telemetría', value: 'Cero rastreadores', className: 'text-success' },
    { label: 'Licencia', value: 'Personal / Código Abierto', className: 'text-fg' },
  ]

  return (
    <ComponentCard className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-1 text-label-sm tracking-wider text-muted uppercase">
          <ComponentIcon name="info" size="sm" className="text-primary" /> Acerca de FocusTask
        </h2>
        <span className="rounded bg-surface-muted px-2 py-0.5 font-mono text-label-sm text-fg">v{version}</span>
      </div>
      <p className="text-body-sm text-muted">
        Diseñado bajo principios de claridad escandinava y respeto absoluto por la privacidad individual. Tus datos habitan
        exclusivamente en tu navegador.
      </p>
      <dl className="flex flex-col gap-2 rounded-xl bg-surface-muted p-3">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-2 text-body-sm">
            <dt className="text-muted">{row.label}</dt>
            <dd className={cn('text-right text-label-md', row.className)}>{row.value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onOpenShortcuts}
          className={cn('flex items-center gap-1 rounded text-label-sm text-primary hover:underline', FOCUS_RING)}
        >
          Guía de atajos de teclado <ComponentIcon name="north_east" size="xs" />
        </button>
        <span className="text-label-sm text-subtle">{new Date().getFullYear()} FocusTask</span>
      </div>
    </ComponentCard>
  )
}
