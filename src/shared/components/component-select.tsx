import { useId } from 'react'
import { cn, describedBy } from '@core/utils'
import { FIELD_BASE } from '@shared/constants'
import type { ComponentSelectProps } from '@shared/types'
import { ComponentField } from './component-field'

export function ComponentSelect({
  id,
  label,
  hint,
  error,
  options,
  placeholder,
  className,
  containerClassName,
  children,
  ...props
}: ComponentSelectProps) {
  const autoId = useId()
  const selectId = id ?? autoId

  return (
    <ComponentField id={selectId} label={label} hint={hint} error={error} className={containerClassName}>
      <div className="relative">
        <select
          id={selectId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(selectId, Boolean(error), Boolean(hint))}
          className={cn(FIELD_BASE, 'h-12 cursor-pointer appearance-none pr-11 pl-4', className)}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options?.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
          {children}
        </select>
        <svg
          className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
        >
          <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </ComponentField>
  )
}
