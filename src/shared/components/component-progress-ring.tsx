import { useId } from 'react'
import { cn } from '@core/utils'
import type { ComponentProgressRingProps } from '@shared/types'

export function ComponentProgressRing({
  value,
  max = 100,
  size = 96,
  strokeWidth = 8,
  children,
  caption,
  className,
  ...props
}: ComponentProgressRingProps) {
  const gradientId = useId()
  const pct = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0
  const rounded = Math.round(pct)
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const isLarge = size >= 80

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={`${rounded}%`}
      aria-label={props['aria-label']}
      className={cn('relative inline-flex shrink-0 items-center justify-center', className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--primary)" />
            <stop offset="100%" stopColor="var(--success)" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--border)" strokeWidth={strokeWidth} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${CSS.escape(gradientId)})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - pct / 100)}
          className="transition-[stroke-dashoffset] duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {children ?? (
          <>
            <span className={cn('text-fg tabular-nums', isLarge ? 'text-headline-md' : 'text-label-md')}>
              {rounded}%
            </span>
            {caption && <span className="text-label-sm text-muted">{caption}</span>}
          </>
        )}
      </div>
    </div>
  )
}
