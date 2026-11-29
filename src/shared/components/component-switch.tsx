import { useId } from 'react'
import { cn } from '@core/utils'
import type { ComponentSwitchProps } from '@shared/types'

export function ComponentSwitch({
  id,
  checked,
  onCheckedChange,
  label,
  description,
  disabled,
  className,
  ...props
}: ComponentSwitchProps) {
  const autoId = useId()
  const switchId = id ?? autoId

  const control = (
    <button
      id={switchId}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={label ? `${switchId}-label` : undefined}
      aria-describedby={description ? `${switchId}-desc` : undefined}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        'relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full p-0.5',
        'transition-colors duration-200 outline-none focus-visible:ring-[3px] focus-visible:ring-focus-ring',
        'disabled:cursor-not-allowed disabled:opacity-50',
        checked ? 'bg-primary' : 'bg-border-strong',
        !label && className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          'size-6 rounded-full bg-white shadow-tier1 transition-transform duration-200',
          checked ? 'translate-x-5' : 'translate-x-0',
        )}
      />
    </button>
  )

  if (!label) return control

  return (
    <div className={cn('flex items-center justify-between gap-4', className)}>
      <div className="flex flex-col">
        <span id={`${switchId}-label`} className="text-body-lg font-medium text-fg">
          {label}
        </span>
        {description && (
          <span id={`${switchId}-desc`} className="text-body-md text-muted">
            {description}
          </span>
        )}
      </div>
      {control}
    </div>
  )
}
