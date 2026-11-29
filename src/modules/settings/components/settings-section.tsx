import { useId } from 'react'
import type { SettingsSectionProps } from '@modules/settings/types'
import { ComponentCard, ComponentIcon } from '@shared/components'

export function SettingsSection({ id, icon, title, description, aside, children }: SettingsSectionProps) {
  const headingId = useId()

  return (
    <ComponentCard id={id} className="flex scroll-mt-24 flex-col gap-4" role="region" aria-labelledby={headingId}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
            <ComponentIcon name={icon} />
          </span>
          <div>
            <h2 id={headingId} className="text-headline-sm text-fg">
              {title}
            </h2>
            <p className="text-body-sm text-muted">{description}</p>
          </div>
        </div>
        {aside}
      </div>
      {children}
    </ComponentCard>
  )
}
