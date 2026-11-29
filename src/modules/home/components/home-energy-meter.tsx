import { MAP_HOME_ENERGY_LABEL } from '@modules/home/constants'
import type { HomeEnergyMeterProps } from '@modules/home/types'

export function HomeEnergyMeter({ energy }: HomeEnergyMeterProps) {
  return (
    <div className="flex w-full flex-col gap-2 rounded-xl bg-surface-muted p-3 md:w-52">
      <div className="flex items-center justify-between text-label-sm text-muted">
        <span>Energía del día</span>
        <span className="text-primary">{MAP_HOME_ENERGY_LABEL[energy.level]}</span>
      </div>
      <div
        role="img"
        aria-label={`${energy.completedPercent}% completado, ${energy.urgentPercent}% urgente pendiente`}
        className="flex h-2 w-full gap-0.5 overflow-hidden rounded-full bg-border"
      >
        <div className="h-full rounded-full bg-success" style={{ width: `${energy.completedPercent}%` }} />
        <div className="h-full rounded-full bg-primary/40" style={{ width: `${energy.urgentPercent}%` }} />
      </div>
      <span className="text-right text-label-sm text-subtle">
        {energy.urgentPending === 0
          ? 'Sin pendientes urgentes'
          : `${energy.urgentPending} ${energy.urgentPending === 1 ? 'pendiente urgente' : 'pendientes urgentes'}`}
      </span>
    </div>
  )
}
