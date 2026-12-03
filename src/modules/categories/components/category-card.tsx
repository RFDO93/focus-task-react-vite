import { Link } from 'react-router'
import { MAP_ROUTE_PATH } from '@core/constants'
import { cn } from '@core/utils'
import { MAP_CATEGORY_COLOR_CLASSES } from '@modules/categories/constants'
import type { CategoryCardProps } from '@modules/categories/types'
import { formatTaskCount } from '@modules/categories/utils'
import { ComponentCard, ComponentIcon, ComponentIconButton } from '@shared/components'
import { FOCUS_RING } from '@shared/constants'

/** Tarjeta (fila en móvil) de una categoría. Toda la tarjeta enlaza a sus tareas, salvo los botones. */
export function CategoryCard({ category, taskCount, onEdit, onDelete }: CategoryCardProps) {
  const colors = MAP_CATEGORY_COLOR_CLASSES[category.color]

  return (
    <ComponentCard interactive padding="none" className="relative flex items-center gap-3 p-3 sm:p-4">
      <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-full', colors.iconBg)}>
        {category.icon ? (
          <ComponentIcon name={category.icon} />
        ) : (
          <span aria-hidden className={cn('size-3 rounded-full', colors.dot)} />
        )}
      </span>

      <div className="flex min-w-0 flex-1 flex-col sm:gap-0.5">
        <Link
          to={`${MAP_ROUTE_PATH.TASKS}?categoria=${encodeURIComponent(category.id)}`}
          className={cn(
            'truncate rounded text-body-lg font-semibold text-fg after:absolute after:inset-0 after:rounded-[inherit]',
            FOCUS_RING,
          )}
        >
          {category.name}
        </Link>
        <span className="text-body-sm text-muted tabular-nums">{formatTaskCount(taskCount)}</span>
      </div>

      <div className="relative z-10 flex shrink-0 items-center">
        <ComponentIconButton
          aria-label={`Editar ${category.name}`}
          title="Editar"
          size="sm"
          icon={<ComponentIcon name="edit" />}
          onClick={() => onEdit(category)}
        />
        <ComponentIconButton
          aria-label={`Eliminar ${category.name}`}
          title="Eliminar"
          size="sm"
          icon={<ComponentIcon name="delete" />}
          onClick={() => onDelete(category)}
          className="hover:bg-priority-high-bg hover:text-danger"
        />
      </div>
    </ComponentCard>
  )
}
