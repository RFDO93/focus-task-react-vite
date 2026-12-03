import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { cn } from '@core/utils'
import type { TaskSortableItemProps } from '@modules/tasks/types'
import { ComponentIcon } from '@shared/components'
import { FOCUS_RING } from '@shared/constants'

/** Fila `<li>` reordenable; solo se arrastra desde el asa. */
export function TaskSortableItem({ id, label, disabled = false, className, children }: TaskSortableItemProps) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled,
  })

  const handle = disabled ? null : (
    <button
      type="button"
      ref={setActivatorNodeRef}
      aria-label={`Reordenar subtarea «${label}»`}
      title="Arrastra para reordenar"
      className={cn(
        '-ml-1.5 inline-flex size-7 shrink-0 cursor-grab touch-none items-center justify-center rounded-md text-subtle transition-colors hover:bg-surface-muted hover:text-fg active:cursor-grabbing',
        FOCUS_RING,
      )}
      {...attributes}
      {...listeners}
    >
      <ComponentIcon name="drag_indicator" size="sm" />
    </button>
  )

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={cn(className, isDragging && 'relative z-10 opacity-90 shadow-tier1 ring-1 ring-primary-soft')}
    >
      {children(handle)}
    </li>
  )
}
