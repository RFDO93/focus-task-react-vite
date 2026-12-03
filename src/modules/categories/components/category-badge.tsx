import { cn } from '@core/utils'
import { useCategories } from '@modules/categories/hooks'
import type { CategoryBadgeProps } from '@modules/categories/types'
import { CategoryPill } from './category-pill'

/** Pill de la categoría de una tarea, resuelta por id. Un id desconocido se muestra como «Sin categoría». */
export function CategoryBadge({ categoryId, className, ...props }: CategoryBadgeProps) {
  const { byId, isLoading } = useCategories()

  if (categoryId && isLoading && !byId.has(categoryId)) {
    return (
      <span
        aria-hidden
        className={cn('inline-block h-5 w-16 animate-pulse rounded-full bg-surface-muted', className)}
      />
    )
  }

  return <CategoryPill category={categoryId ? (byId.get(categoryId) ?? null) : null} className={className} {...props} />
}
