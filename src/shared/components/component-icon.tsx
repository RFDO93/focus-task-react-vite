import { cn } from '@core/utils'
import type { ComponentIconProps, ComponentIconSize } from '@shared/types'

const SIZE_CLASSES: Record<ComponentIconSize, string> = {
  xs: 'text-sm',
  sm: 'text-base',
  md: 'text-xl',
  lg: 'text-2xl',
  xl: 'text-[2rem]',
}

export function ComponentIcon({ name, filled = false, size, label, className, ...props }: ComponentIconProps) {
  return (
    <span
      className={cn('icon', filled && 'icon-filled', size && SIZE_CLASSES[size], className)}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      {...props}
    >
      {name}
    </span>
  )
}
