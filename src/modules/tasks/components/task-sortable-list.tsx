import { closestCenter, DndContext, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import type { Announcements, DragEndEvent, Modifier, ScreenReaderInstructions } from '@dnd-kit/core'
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable'
import type { TaskSortableListProps } from '@modules/tasks/types'

/** Solo movimiento vertical. */
const restrictToVerticalAxis: Modifier = ({ transform }) => ({ ...transform, x: 0 })

const SCREEN_READER_INSTRUCTIONS: ScreenReaderInstructions = {
  draggable:
    'Para reordenar, pulsa espacio o Enter para levantar la subtarea, muévela con las flechas y pulsa espacio o Enter para soltarla. Escape cancela.',
}

const ANNOUNCEMENTS: Announcements = {
  onDragStart: () => 'Subtarea levantada.',
  onDragOver: ({ over }) => (over ? 'Subtarea movida.' : 'La subtarea está fuera de la lista.'),
  onDragEnd: ({ over }) => (over ? 'Subtarea soltada en su nueva posición.' : 'Subtarea soltada.'),
  onDragCancel: () => 'Reordenación cancelada.',
}

/** Lista vertical reordenable por arrastre (ratón, táctil y teclado). */
export function TaskSortableList({ ids, disabled = false, onReorder, children }: TaskSortableListProps) {
  const sensors = useSensors(
    // Pequeño umbral para no confundir un toque con un arrastre.
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (over && active.id !== over.id) onReorder(String(active.id), String(over.id))
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      modifiers={[restrictToVerticalAxis]}
      onDragEnd={handleDragEnd}
      accessibility={{ screenReaderInstructions: SCREEN_READER_INSTRUCTIONS, announcements: ANNOUNCEMENTS }}
    >
      <SortableContext items={ids} strategy={verticalListSortingStrategy} disabled={disabled}>
        {children}
      </SortableContext>
    </DndContext>
  )
}
