import type { AuthFeatureCardProps } from '@modules/auth/types'
import { ComponentIcon } from '@shared/components'

export function AuthFeatureCard({ feature }: AuthFeatureCardProps) {
  return (
    <li className="flex items-start gap-4 rounded-xl bg-surface p-5 shadow-tier1 transition-shadow duration-200 hover:shadow-tier2 dark:border dark:border-border">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary-soft">
        <ComponentIcon name={feature.icon} filled size="lg" className={feature.iconClassName} />
      </span>
      <span className="flex flex-col gap-1">
        <span className="text-headline-sm text-fg">{feature.title}</span>
        <span className="text-body-md text-muted">{feature.description}</span>
      </span>
    </li>
  )
}
