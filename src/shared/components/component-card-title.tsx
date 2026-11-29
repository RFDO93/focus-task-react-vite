import type { ComponentPropsWithRef } from 'react'
import { cn } from '@core/utils'

export function ComponentCardTitle({ className, ...props }: ComponentPropsWithRef<'h3'>) {
  return <h3 className={cn('text-headline-sm text-fg', className)} {...props} />
}
