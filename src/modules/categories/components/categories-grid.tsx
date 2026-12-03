import type { CategoriesGridProps } from '@modules/categories/types'
import { ComponentButton, ComponentCard, ComponentEmptyState, ComponentIcon } from '@shared/components'
import { CategoriesEmptyState } from './categories-empty-state'
import { CategoryCard } from './category-card'
import { CategoryUncategorizedCard } from './category-uncategorized-card'

const GRID = 'grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3'
const SKELETON_KEYS = [0, 1, 2, 3, 4, 5]

/** Rejilla de categorías con sus estados de carga, error y vacío. */
export function CategoriesGrid({
  categories,
  counts,
  uncategorizedCount,
  isLoading,
  error,
  onRetry,
  onCreate,
  onEdit,
  onDelete,
}: CategoriesGridProps) {
  if (isLoading) {
    return (
      <div className={GRID} aria-busy="true" aria-label="Cargando categorías">
        {SKELETON_KEYS.map((key) => (
          <div key={key} className="h-[4.5rem] animate-pulse rounded-2xl bg-surface-muted sm:h-20" />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <ComponentCard>
        <ComponentEmptyState
          icon="cloud_off"
          title="No se pudieron cargar las categorías"
          description={error}
          action={
            <ComponentButton variant="secondary" leftIcon={<ComponentIcon name="refresh" />} onClick={onRetry}>
              Reintentar
            </ComponentButton>
          }
        />
      </ComponentCard>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      {categories.length === 0 && <CategoriesEmptyState onCreate={onCreate} />}
      {(categories.length > 0 || uncategorizedCount > 0) && (
        <ul className={GRID}>
          {categories.map((category) => (
            <li key={category.id}>
              <CategoryCard
                category={category}
                taskCount={counts.get(category.id) ?? 0}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            </li>
          ))}
          {uncategorizedCount > 0 && (
            <li>
              <CategoryUncategorizedCard taskCount={uncategorizedCount} />
            </li>
          )}
        </ul>
      )}
    </div>
  )
}
