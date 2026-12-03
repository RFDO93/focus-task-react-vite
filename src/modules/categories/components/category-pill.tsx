import { cn } from '@core/utils'
import { MAP_CATEGORY_COLOR_CLASSES, UNCATEGORIZED } from '@modules/categories/constants'
import type { CategoryPillProps } from '@modules/categories/types'
import { ComponentIcon } from '@shared/components'

/** Pill con el color, el icono y el nombre de una categoría (o «Sin categoría» si es null). */
export function CategoryPill({ category, className, children, ...props }: CategoryPillProps) {
  return (
    <span
      className={cn(
        'inline-flex max-w-full items-center gap-1 rounded-full px-2.5 py-0.5 text-label-sm whitespace-nowrap',
        category ? MAP_CATEGORY_COLOR_CLASSES[category.color].badge : 'bg-surface-muted text-muted',
        className,
      )}
      {...props}
    >
      {category?.icon && <ComponentIcon name={category.icon} size="xs" />}
      <span className="truncate">{children ?? category?.name ?? UNCATEGORIZED.label}</span>
    </span>
  )
}
