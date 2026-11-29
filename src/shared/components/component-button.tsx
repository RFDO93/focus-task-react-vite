import { cn } from '@core/utils'
import { FOCUS_RING } from '@shared/constants'
import type { ComponentButtonProps, ComponentButtonSize, ComponentButtonVariant } from '@shared/types'
import { ComponentSpinner } from './component-spinner'

const VARIANT_CLASSES: Record<ComponentButtonVariant, string> = {
  primary: 'bg-primary text-on-primary hover:bg-primary-hover',
  secondary: 'border border-border bg-transparent text-fg hover:bg-surface-muted',
  ghost: 'bg-transparent text-fg hover:bg-surface-muted',
  danger: 'bg-danger text-white hover:bg-danger-hover',
}

// 48px en móvil, 44px en desktop (tamaño md por defecto)
const SIZE_CLASSES: Record<ComponentButtonSize, string> = {
  sm: 'h-9 px-3.5 text-label-md',
  md: 'h-12 px-5 text-label-lg lg:h-11',
  lg: 'h-14 px-6 text-label-lg',
}

export function ComponentButton({
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  loading = false,
  fullWidth = false,
  disabled,
  className,
  children,
  type = 'button',
  ...props
}: ComponentButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        'inline-flex shrink-0 items-center justify-center gap-2 rounded-xl select-none [&_.icon]:text-lg',
        'transition-[background-color,transform,color] duration-150 active:scale-[0.98]',
        'disabled:pointer-events-none disabled:opacity-50',
        FOCUS_RING,
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {loading ? <ComponentSpinner /> : leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  )
}
