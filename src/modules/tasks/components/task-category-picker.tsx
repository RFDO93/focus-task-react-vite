import { MAP_CATEGORY_COLOR_CLASSES, UNCATEGORIZED } from '@modules/categories/constants'
import { useCategories } from '@modules/categories/hooks'
import { TASK_CATEGORY_LIMIT } from '@modules/tasks/constants'
import type { TaskCategoryPickerProps } from '@modules/tasks/types'
import { ComponentChip, ComponentIcon } from '@shared/components'

const SKELETON_KEYS = [0, 1, 2, 3]

/** Selección múltiple de categorías (hasta `TASK_CATEGORY_LIMIT`); «Sin categoría» vacía la selección. */
export function TaskCategoryPicker({ value, onValueChange, onCreate }: TaskCategoryPickerProps) {
  const { categories, isLoading } = useCategories()
  const isFull = value.length >= TASK_CATEGORY_LIMIT

  const toggle = (categoryId: string) => {
    if (value.includes(categoryId)) onValueChange(value.filter((id) => id !== categoryId))
    else if (!isFull) onValueChange([...value, categoryId])
  }

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-1 flex w-full items-center justify-between gap-2 text-label-lg text-fg">
        <span className="flex items-center gap-1.5">
          <ComponentIcon name="label" size="sm" className="text-muted" /> Categorías
        </span>
        <span aria-live="polite" className="text-label-sm font-normal text-muted tabular-nums">
          {value.length}/{TASK_CATEGORY_LIMIT}
        </span>
      </legend>
      <div className="flex flex-wrap gap-2" aria-busy={isLoading || undefined}>
        <ComponentChip
          appearance="ring"
          icon="add"
          aria-label="Crear categoría"
          title="Crear categoría"
          onClick={onCreate}
          className="border border-dashed border-primary bg-transparent! text-primary! hover:bg-primary-soft!"
        >
          Nueva
        </ComponentChip>
        {isLoading && categories.length === 0
          ? SKELETON_KEYS.map((key) => <span key={key} className="h-9 w-24 animate-pulse rounded-xl bg-surface-muted" />)
          : categories.map((category) => {
              const selected = value.includes(category.id)
              return (
                <ComponentChip
                  key={category.id}
                  appearance="ring"
                  selected={selected}
                  disabled={!selected && isFull}
                  title={!selected && isFull ? `Máximo ${TASK_CATEGORY_LIMIT} categorías por tarea` : undefined}
                  dotClassName={MAP_CATEGORY_COLOR_CLASSES[category.color].dot}
                  onClick={() => toggle(category.id)}
                >
                  {category.name}
                </ComponentChip>
              )
            })}
        <ComponentChip appearance="ring" icon="label_off" selected={value.length === 0} onClick={() => onValueChange([])}>
          {UNCATEGORIZED.label}
        </ComponentChip>
      </div>
      {isFull && (
        <p className="text-label-sm text-muted">
          Has elegido el máximo de {TASK_CATEGORY_LIMIT} categorías. Quita una para elegir otra.
        </p>
      )}
    </fieldset>
  )
}
