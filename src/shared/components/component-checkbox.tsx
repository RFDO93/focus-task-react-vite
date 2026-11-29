import { useId } from 'react'
import { cn } from '@core/utils'
import type { ComponentCheckboxProps } from '@shared/types'

export function ComponentCheckbox({
  id,
  label,
  strikeLabel = false,
  className,
  disabled,
  ...props
}: ComponentCheckboxProps) {
  const autoId = useId()
  const inputId = id ?? autoId

  return (
    <label
      htmlFor={inputId}
      className={cn(
        'group inline-flex cursor-pointer items-start gap-2 select-none',
        disabled && 'cursor-not-allowed opacity-50',
        className,
      )}
    >
      {/* Área táctil de 44px alrededor de la caja visual de 22px */}
      <span className="relative -m-[11px] inline-flex size-11 shrink-0 items-center justify-center">
        <input
          id={inputId}
          type="checkbox"
          disabled={disabled}
          className="peer absolute inset-0 m-0 cursor-[inherit] opacity-0"
          {...props}
        />
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none flex size-[22px] items-center justify-center rounded-md border-2 border-border-strong bg-surface text-white',
            'transition-[background-color,border-color,box-shadow] duration-150',
            'peer-checked:animate-check-pop peer-checked:border-success peer-checked:bg-success',
            'peer-hover:border-success/70 peer-focus-visible:ring-[3px] peer-focus-visible:ring-focus-ring',
            '[&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100',
          )}
        >
          <svg viewBox="0 0 16 16" fill="none" className="size-3.5 transition-opacity duration-150">
            <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </span>
      {label && (
        <span
          className={cn(
            'text-body-md text-fg transition-colors duration-200',
            strikeLabel && 'group-has-checked:text-subtle group-has-checked:line-through',
          )}
        >
          {label}
        </span>
      )}
    </label>
  )
}
