import { cn } from '@core/utils'
import type { ComponentLogoProps } from '@core/types'
import { ComponentIcon } from '@shared/components'

export function ComponentLogo({ withTagline = false, className }: ComponentLogoProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-on-primary">
        <ComponentIcon name="task_alt" filled size="sm" />
      </span>
      <div className="flex flex-col">
        <span className="text-headline-sm leading-none tracking-tight text-fg">FocusTask</span>
        {withTagline && <span className="text-label-sm text-primary">Personal PWA</span>}
      </div>
    </div>
  )
}
