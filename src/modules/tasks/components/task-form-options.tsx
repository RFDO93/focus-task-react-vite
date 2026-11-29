import { LIST_REMINDER_MINUTES, LIST_TASK_REPEAT, MAP_TASK_REPEAT_LABEL } from '@modules/tasks/constants'
import type { TaskFormOptionsProps, TaskRepeat } from '@modules/tasks/types'
import { formatReminder } from '@modules/tasks/utils'
import { ComponentCompactSelect, ComponentIcon, ComponentSwitch } from '@shared/components'

const REMINDER_OPTIONS = LIST_REMINDER_MINUTES.map((minutes) => ({ value: String(minutes), label: formatReminder(minutes) }))
const REPEAT_OPTIONS = LIST_TASK_REPEAT.map((value) => ({ value, label: MAP_TASK_REPEAT_LABEL[value] }))

export function TaskFormOptions({
  reminderEnabled,
  reminder,
  repeat,
  onReminderEnabledChange,
  onReminderChange,
  onRepeatChange,
}: TaskFormOptionsProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl bg-surface-muted p-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface text-primary">
            <ComponentIcon name="notifications" />
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="text-label-md text-fg">Recordatorio PWA</span>
            <span className="text-body-sm text-muted">
              {reminderEnabled ? `Aviso ${formatReminder(reminder)}` : 'Sin aviso'}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {reminderEnabled && (
            <ComponentCompactSelect
              aria-label="Antelación del recordatorio"
              options={REMINDER_OPTIONS}
              value={String(reminder)}
              onChange={(event) => onReminderChange(Number(event.target.value))}
            />
          )}
          <ComponentSwitch
            checked={reminderEnabled}
            onCheckedChange={onReminderEnabledChange}
            aria-label="Activar recordatorio"
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface text-fg">
            <ComponentIcon name="repeat" />
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="text-label-md text-fg">Repetir tarea</span>
            <span className="text-body-sm text-muted">Frecuencia de recurrencia</span>
          </div>
        </div>
        <ComponentCompactSelect
          aria-label="Repetir tarea"
          options={REPEAT_OPTIONS}
          value={repeat}
          onChange={(event) => onRepeatChange(event.target.value as TaskRepeat)}
        />
      </div>
    </div>
  )
}
