import { useId } from 'react'
import { cn } from '@core/utils'
import type { SettingsToggleRowProps } from '@modules/settings/types'
import { ComponentIcon, ComponentSwitch } from '@shared/components'

export function SettingsToggleRow({ icon, label, description, checked, onCheckedChange, compact = false }: SettingsToggleRowProps) {
  const labelId = useId()
  const descriptionId = useId()

  return (
    <div className={cn('flex items-center justify-between gap-3 rounded-xl bg-surface-muted', compact ? 'p-2' : 'p-4')}>
      <div className="flex min-w-0 items-center gap-2">
        <span
          className={cn(
            'flex shrink-0 items-center justify-center text-muted',
            compact ? 'size-8 rounded-lg bg-surface' : '',
          )}
        >
          <ComponentIcon name={icon} />
        </span>
        <div className="flex min-w-0 flex-col">
          <span id={labelId} className={compact ? 'text-label-md text-fg' : 'text-label-lg text-fg'}>
            {label}
          </span>
          <span id={descriptionId} className="text-body-sm text-muted">
            {description}
          </span>
        </div>
      </div>
      <ComponentSwitch
        checked={checked}
        onCheckedChange={onCheckedChange}
        aria-labelledby={labelId}
        aria-describedby={descriptionId}
      />
    </div>
  )
}
