import type { ComponentPropsWithRef } from 'react'
import { cn } from '@core/utils'

export function ComponentCardFooter({ className, ...props }: ComponentPropsWithRef<'div'>) {
  return <div className={cn('mt-4 flex items-center justify-end gap-2', className)} {...props} />
}
