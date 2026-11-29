import { cn } from '@core/utils'
import type { ComponentProgressBarProps } from '@shared/types'

export function ComponentProgressBar({
  value,
  max = 100,
  label,
  showValue = false,
  className,
  ...props
}: ComponentProgressBarProps) {
  const pct = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0
  const rounded = Math.round(pct)

  return (
    <div className={cn('flex flex-col gap-2', className)} {...props}>
      {(label || showValue) && (
        <div className="flex items-baseline justify-between gap-3">
          {label && <span className="text-label-lg text-fg">{label}</span>}
          {showValue && <span className="text-label-md text-muted tabular-nums">{rounded}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={`${rounded}%`}
        aria-label={typeof label === 'string' ? label : undefined}
        className="h-2 w-full overflow-hidden rounded-full bg-border"
      >
        <div
          className="h-full rounded-full bg-linear-to-r from-primary to-success transition-[width] duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
