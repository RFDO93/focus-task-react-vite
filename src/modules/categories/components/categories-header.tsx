import type { CategoriesHeaderProps } from '@modules/categories/types'
import { formatTaskCount } from '@modules/categories/utils'
import { ComponentButton, ComponentIcon } from '@shared/components'

export function CategoriesHeader({ categoryCount, taskCount, onCreate }: CategoriesHeaderProps) {
  return (
    <header className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
      <div className="flex flex-col">
        <p className="mb-1 text-label-sm tracking-wider text-primary uppercase">Workspace • Focus Flow</p>
        <h1 className="text-headline-lg text-fg">Categorías</h1>
        <p className="text-body-md text-muted tabular-nums">
          {categoryCount} {categoryCount === 1 ? 'categoría' : 'categorías'} · {formatTaskCount(taskCount)}
        </p>
      </div>
      <ComponentButton leftIcon={<ComponentIcon name="add" />} onClick={onCreate} className="hidden lg:inline-flex">
        Nueva categoría
      </ComponentButton>
    </header>
  )
}
