import type { ComponentPropsWithRef } from 'react'
import { cn } from '@core/utils'

export function ComponentKbd({ className, ...props }: ComponentPropsWithRef<'kbd'>) {
  return (
    <kbd
      className={cn(
        'inline-flex h-6 min-w-6 items-center justify-center rounded-md border border-border bg-surface-muted px-1.5',
        'font-sans text-label-sm text-muted shadow-[inset_0_-1px_0_var(--border)]',
        className,
      )}
      {...props}
    />
  )
}
