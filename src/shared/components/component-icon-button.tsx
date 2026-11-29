import { cn } from '@core/utils'
import { FOCUS_RING } from '@shared/constants'
import type {
  ComponentIconButtonProps,
  ComponentIconButtonSize,
  ComponentIconButtonVariant,
} from '@shared/types'

const VARIANT_CLASSES: Record<ComponentIconButtonVariant, string> = {
  ghost: 'text-muted hover:bg-surface-muted hover:text-fg',
  secondary: 'border border-border text-fg hover:bg-surface-muted',
  primary: 'bg-primary text-on-primary hover:bg-primary-hover',
}

const SIZE_CLASSES: Record<ComponentIconButtonSize, string> = {
  sm: 'size-9 [&_svg]:size-4 [&_.icon]:text-lg',
  md: 'size-12 lg:size-11 [&_svg]:size-5 [&_.icon]:text-xl',
  lg: 'size-14 [&_svg]:size-6 [&_.icon]:text-2xl',
}

export function ComponentIconButton({
  icon,
  variant = 'ghost',
  size = 'md',
  round = false,
  className,
  type = 'button',
  ...props
}: ComponentIconButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex shrink-0 items-center justify-center transition-[background-color,color,transform] duration-150',
        'active:scale-[0.96] disabled:pointer-events-none disabled:opacity-50',
        round ? 'rounded-full' : 'rounded-xl',
        FOCUS_RING,
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      {icon}
    </button>
  )
}
