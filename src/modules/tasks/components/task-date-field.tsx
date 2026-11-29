import { useId } from 'react'
import { cn } from '@core/utils'
import { LIST_DATE_PRESET, MAP_DATE_PRESET_LABEL } from '@modules/tasks/constants'
import type { TaskDateFieldProps } from '@modules/tasks/types'
import { getDatePreset, resolveDatePreset } from '@modules/tasks/utils'
import { ComponentChip, ComponentIcon } from '@shared/components'
import { FIELD_BASE } from '@shared/constants'

export function TaskDateField({ dueDate, dueTime, todayKey, error, onDateChange, onTimeChange }: TaskDateFieldProps) {
  const id = useId()
  const errorId = `${id}-error`
  const activePreset = getDatePreset(dueDate || null, todayKey)

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-1 flex items-center gap-1.5 text-label-lg text-fg">
        <ComponentIcon name="event_upcoming" size="sm" className="text-primary" /> Fecha y Hora límite
      </legend>

      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Fechas rápidas">
        {LIST_DATE_PRESET.map((preset) => (
          <ComponentChip
            key={preset}
            size="sm"
            selected={activePreset === preset}
            onClick={() => onDateChange(resolveDatePreset(preset, todayKey) ?? '')}
          >
            {MAP_DATE_PRESET_LABEL[preset]}
          </ComponentChip>
        ))}
        {dueDate && activePreset === null && (
          <ComponentChip size="sm" selected icon="calendar_month">
            Personalizada
          </ComponentChip>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="relative">
          <ComponentIcon name="calendar_today" size="sm" className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-primary" />
          <input
            type="date"
            aria-label="Fecha"
            value={dueDate}
            onChange={(event) => onDateChange(event.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            className={cn(FIELD_BASE, 'h-11 pr-2 pl-9 text-body-sm')}
          />
        </div>
        <div className="relative">
          <ComponentIcon name="schedule" size="sm" className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-primary" />
          <input
            type="time"
            aria-label="Hora"
            value={dueTime}
            disabled={!dueDate}
            onChange={(event) => onTimeChange(event.target.value)}
            className={cn(FIELD_BASE, 'h-11 pr-2 pl-9 text-body-sm')}
          />
        </div>
      </div>
      {error && (
        <p id={errorId} className="text-body-sm text-danger">
          {error}
        </p>
      )}
    </fieldset>
  )
}
