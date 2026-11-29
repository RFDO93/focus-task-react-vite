import { cn } from '@core/utils'
import { FOCUS_RING } from '@shared/constants'
import type { ComponentFabProps } from '@shared/types'

export function ComponentFab({ icon, label, fixed = true, className, type = 'button', ...props }: ComponentFabProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex h-14 items-center justify-center gap-2 rounded-full bg-primary text-on-primary shadow-tier3',
        'transition-[background-color,transform] duration-150 hover:bg-primary-hover active:scale-[0.96]',
        '[&_svg]:size-6 [&_.icon]:text-2xl',
        label ? 'px-6 text-label-lg' : 'w-14',
        fixed &&
          'fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40',
        FOCUS_RING,
        className,
      )}
      {...props}
    >
      {icon}
      {label}
    </button>
  )
}
