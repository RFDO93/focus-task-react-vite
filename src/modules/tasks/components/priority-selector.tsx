import { cn } from '@core/utils'
import { LIST_PRIORITY, MAP_PRIORITY_LABEL } from '@modules/tasks/constants'
import type { Priority, PrioritySelectorProps } from '@modules/tasks/types'
import { ComponentIcon, ComponentSegmentedControl } from '@shared/components'
import type { ComponentSegmentedOption } from '@shared/types'

const ICON_COLOR: Record<Priority, string> = {
  high: 'text-priority-high',
  medium: 'text-priority-medium',
  low: 'text-priority-low',
}

const SELECTED_CLASSES: Record<Priority, string> = {
  high: 'bg-priority-high-bg text-priority-high-text shadow-tier1',
  medium: 'bg-priority-medium-bg text-priority-medium-text shadow-tier1',
  low: 'bg-priority-low-bg text-priority-low-text shadow-tier1',
}

/** Selector segmentado Alta / Media / Baja del formulario de tarea. */
export function PrioritySelector({ value, onValueChange, className }: PrioritySelectorProps) {
  const options: ComponentSegmentedOption<Priority>[] = LIST_PRIORITY.map((priority) => ({
    value: priority,
    label: MAP_PRIORITY_LABEL[priority],
    icon: (
      <ComponentIcon
        name="flag"
        filled={priority === value}
        className={cn(priority !== value && ICON_COLOR[priority])}
      />
    ),
    selectedClassName: SELECTED_CLASSES[priority],
  }))

  return (
    <ComponentSegmentedControl
      aria-label="Nivel de prioridad"
      options={options}
      value={value}
      onValueChange={onValueChange}
      fullWidth
      className={className}
    />
  )
}
