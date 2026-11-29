import { useId } from 'react'
import { cn, describedBy } from '@core/utils'
import { FIELD_BASE } from '@shared/constants'
import type { ComponentTextareaProps } from '@shared/types'
import { ComponentField } from './component-field'

export function ComponentTextarea({
  id,
  label,
  hint,
  error,
  rows = 4,
  className,
  containerClassName,
  ...props
}: ComponentTextareaProps) {
  const autoId = useId()
  const textareaId = id ?? autoId

  return (
    <ComponentField id={textareaId} label={label} hint={hint} error={error} className={containerClassName}>
      <textarea
        id={textareaId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(textareaId, Boolean(error), Boolean(hint))}
        className={cn(FIELD_BASE, 'min-h-24 resize-y px-4 py-3', className)}
        {...props}
      />
    </ComponentField>
  )
}
