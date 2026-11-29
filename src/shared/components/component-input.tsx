import { useId } from 'react'
import { cn, describedBy } from '@core/utils'
import { FIELD_BASE } from '@shared/constants'
import type { ComponentInputProps } from '@shared/types'
import { ComponentField } from './component-field'

export function ComponentInput({
  id,
  label,
  hint,
  error,
  leftIcon,
  rightSlot,
  className,
  containerClassName,
  ...props
}: ComponentInputProps) {
  const autoId = useId()
  const inputId = id ?? autoId

  return (
    <ComponentField id={inputId} label={label} hint={hint} error={error} className={containerClassName}>
      <div className="relative">
        {leftIcon && (
          <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-subtle [&_svg]:size-5 [&_.icon]:text-xl">
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(inputId, Boolean(error), Boolean(hint))}
          className={cn(FIELD_BASE, 'h-12 px-4', leftIcon != null && 'pl-11', rightSlot != null && 'pr-12', className)}
          {...props}
        />
        {rightSlot != null && <span className="absolute inset-y-0 right-1 flex items-center">{rightSlot}</span>}
      </div>
    </ComponentField>
  )
}
