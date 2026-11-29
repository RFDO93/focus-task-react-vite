import { useState } from 'react'
import { cn, getInitials } from '@core/utils'
import type { ComponentAvatarProps, ComponentAvatarSize } from '@shared/types'

const SIZE_CLASSES: Record<ComponentAvatarSize, string> = {
  sm: 'size-8 text-label-sm',
  md: 'size-10 text-label-md',
  lg: 'size-14 text-headline-sm',
}

export function ComponentAvatar({ name, src, size = 'sm', ring = false, className }: ComponentAvatarProps) {
  const [failed, setFailed] = useState(false)
  const base = cn(
    'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full',
    SIZE_CLASSES[size],
    ring && 'ring-2 ring-border',
    className,
  )

  if (src && !failed) {
    return <img src={src} alt={name} className={cn(base, 'object-cover')} onError={() => setFailed(true)} />
  }

  return (
    <span role="img" aria-label={name} className={cn(base, 'bg-primary-soft text-primary')}>
      {getInitials(name)}
    </span>
  )
}
