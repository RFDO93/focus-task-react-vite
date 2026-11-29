import { cn } from '@core/utils'
import type { ComponentCardProps } from '@shared/types'

export function ComponentCard({
  interactive = false,
  radius = 'md',
  padding = 'default',
  className,
  ...props
}: ComponentCardProps) {
  return (
    <div
      className={cn(
        'border border-border bg-surface text-fg shadow-tier1',
        radius === 'lg' ? 'rounded-3xl' : 'rounded-2xl',
        padding === 'default' && 'p-4 md:p-6',
        interactive &&
          'transition-[box-shadow,transform,border-color] duration-200 hover:scale-[1.01] hover:border-border-strong hover:shadow-tier2',
        className,
      )}
      {...props}
    />
  )
}
