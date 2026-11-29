import { cn } from '@core/utils'
import { MAP_CATEGORY_LABEL } from '@modules/tasks/constants'
import type { Category, CategoryBadgeProps } from '@modules/tasks/types'

const CATEGORY_CLASSES: Record<Category, string> = {
  trabajo: 'bg-cat-trabajo-bg text-cat-trabajo-text',
  personal: 'bg-cat-personal-bg text-cat-personal-text',
  salud: 'bg-cat-salud-bg text-cat-salud-text',
  estudio: 'bg-cat-estudio-bg text-cat-estudio-text',
}

export function CategoryBadge({ category, className, children, ...props }: CategoryBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-label-sm whitespace-nowrap',
        CATEGORY_CLASSES[category],
        className,
      )}
      {...props}
    >
      {children ?? MAP_CATEGORY_LABEL[category]}
    </span>
  )
}
