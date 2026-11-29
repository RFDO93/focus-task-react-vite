import { LIST_CATEGORY, MAP_CATEGORY_DOT, MAP_CATEGORY_LABEL } from '@modules/tasks/constants'
import type { TaskCategoryPickerProps } from '@modules/tasks/types'
import { ComponentChip, ComponentIcon } from '@shared/components'

export function TaskCategoryPicker({ value, onValueChange }: TaskCategoryPickerProps) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-1 flex items-center gap-1.5 text-label-lg text-fg">
        <ComponentIcon name="label" size="sm" className="text-muted" /> Categoría
      </legend>
      <div className="flex flex-wrap gap-2">
        {LIST_CATEGORY.map((category) => (
          <ComponentChip
            key={category}
            appearance="ring"
            selected={category === value}
            dotClassName={MAP_CATEGORY_DOT[category]}
            onClick={() => onValueChange(category)}
          >
            {MAP_CATEGORY_LABEL[category]}
          </ComponentChip>
        ))}
      </div>
    </fieldset>
  )
}
