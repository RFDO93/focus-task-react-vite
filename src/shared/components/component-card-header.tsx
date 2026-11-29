import type { ComponentPropsWithRef } from 'react'
import { cn } from '@core/utils'

export function ComponentCardHeader({ className, ...props }: ComponentPropsWithRef<'div'>) {
  return <div className={cn('mb-4 flex items-start justify-between gap-3', className)} {...props} />
}
