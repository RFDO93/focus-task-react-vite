import type { ComponentPropsWithRef } from 'react'
import { cn } from '@core/utils'

export function ComponentCardContent({ className, ...props }: ComponentPropsWithRef<'div'>) {
  return <div className={cn('flex flex-col gap-3', className)} {...props} />
}
