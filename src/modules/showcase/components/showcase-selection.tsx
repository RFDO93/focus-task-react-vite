import { useState } from 'react'
import type { ShowcaseStatusFilter } from '@modules/showcase/types'
import { PrioritySelector } from '@modules/tasks/components'
import type { Priority } from '@modules/tasks/types'
import {
  ComponentCard,
  ComponentCheckbox,
  ComponentSegmentedControl,
  ComponentSwitch,
} from '@shared/components'
import { ShowcaseSection } from './showcase-section'

export function ShowcaseSelection() {
  const [filter, setFilter] = useState<ShowcaseStatusFilter>('todas')
  const [priority, setPriority] = useState<Priority>('high')
  const [notifications, setNotifications] = useState(true)

  return (
    <ShowcaseSection title="Selección">
      <div className="flex flex-wrap items-center gap-6">
        <ComponentCheckbox label="Sin marcar" />
        <ComponentCheckbox label="Marcado" defaultChecked strikeLabel />
        <ComponentCheckbox label="Deshabilitado" disabled />
      </div>
      <ComponentSegmentedControl<ShowcaseStatusFilter>
        aria-label="Filtrar tareas"
        value={filter}
        onValueChange={setFilter}
        options={[
          { value: 'todas', label: 'Todas', count: 12 },
          { value: 'pendientes', label: 'Pendientes', count: 8 },
          { value: 'completadas', label: 'Completadas', count: 4 },
        ]}
      />
      <div className="flex max-w-md flex-col gap-1.5">
        <span className="text-label-lg text-fg">Nivel de prioridad</span>
        <PrioritySelector value={priority} onValueChange={setPriority} />
      </div>
      <ComponentCard>
        <ComponentSwitch
          checked={notifications}
          onCheckedChange={setNotifications}
          label="Notificaciones"
          description="Recordatorios de tareas próximas a vencer"
        />
      </ComponentCard>
    </ShowcaseSection>
  )
}
