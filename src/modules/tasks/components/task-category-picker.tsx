import { Link } from 'react-router'
import { MAP_ROUTE_PATH } from '@core/constants'
import { cn } from '@core/utils'
import { MAP_CATEGORY_COLOR_CLASSES, UNCATEGORIZED } from '@modules/categories/constants'
import { useCategories } from '@modules/categories/hooks'
import type { TaskCategoryPickerProps } from '@modules/tasks/types'
import { ComponentChip, ComponentIcon } from '@shared/components'
import { FOCUS_RING } from '@shared/constants'

const SKELETON_KEYS = [0, 1, 2, 3]

export function TaskCategoryPicker({ value, onValueChange }: TaskCategoryPickerProps) {
  const { categories, isLoading } = useCategories()

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-1 flex w-full items-center justify-between gap-2 text-label-lg text-fg">
        <span className="flex items-center gap-1.5">
          <ComponentIcon name="label" size="sm" className="text-muted" /> Categoría
        </span>
        <Link
          to={MAP_ROUTE_PATH.CATEGORIES}
          className={cn('rounded text-label-sm font-normal text-primary hover:underline', FOCUS_RING)}
        >
          Gestionar categorías
        </Link>
      </legend>
      <div className="flex flex-wrap gap-2" aria-busy={isLoading || undefined}>
        {isLoading && categories.length === 0
          ? SKELETON_KEYS.map((key) => <span key={key} className="h-9 w-24 animate-pulse rounded-xl bg-surface-muted" />)
          : categories.map((category) => (
              <ComponentChip
                key={category.id}
                appearance="ring"
                selected={category.id === value}
                dotClassName={MAP_CATEGORY_COLOR_CLASSES[category.color].dot}
                onClick={() => onValueChange(category.id)}
              >
                {category.name}
              </ComponentChip>
            ))}
        <ComponentChip appearance="ring" icon="label_off" selected={value === null} onClick={() => onValueChange(null)}>
          {UNCATEGORIZED.label}
        </ComponentChip>
      </div>
    </fieldset>
  )
}
