import type { SettingsActionCardProps } from '@modules/settings/types'
import { ComponentIcon } from '@shared/components'

export function SettingsActionCard({ icon, iconClassName, title, description, children }: SettingsActionCardProps) {
  return (
    <div className="flex flex-col items-start gap-1 rounded-xl bg-surface-muted p-4">
      <ComponentIcon name={icon} size="lg" className={iconClassName} />
      <span className="mt-1 text-label-lg text-fg">{title}</span>
      <span className="text-body-sm text-muted">{description}</span>
      <div className="mt-auto flex flex-wrap gap-2 pt-3">{children}</div>
    </div>
  )
}
