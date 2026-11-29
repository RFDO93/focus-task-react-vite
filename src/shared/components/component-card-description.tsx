import type { ComponentPropsWithRef } from 'react'
import { cn } from '@core/utils'

export function ComponentCardDescription({ className, ...props }: ComponentPropsWithRef<'p'>) {
  return <p className={cn('text-body-md text-muted', className)} {...props} />
}
