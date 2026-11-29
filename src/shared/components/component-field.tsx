import { cn } from '@core/utils'
import type { ComponentFieldProps } from '@shared/types'

/** Envoltorio de label + ayuda/error compartido por Input, Textarea y Select. */
export function ComponentField({ id, label, hint, error, className, children }: ComponentFieldProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && (
        <label htmlFor={id} className="text-label-lg text-fg">
          {label}
        </label>
      )}
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-body-sm text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-body-sm text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}
