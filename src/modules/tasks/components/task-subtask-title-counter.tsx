import { cn } from '@core/utils'
import { SUBTASK_TITLE_MAX_LENGTH } from '@modules/tasks/constants'
import type { TaskSubtaskTitleCounterProps } from '@modules/tasks/types'

/** Contador «actual/máximo» del título de una subtarea; se resalta al llegar al límite. */
export function TaskSubtaskTitleCounter({ length, className }: TaskSubtaskTitleCounterProps) {
  return (
    <span
      aria-live="polite"
      className={cn(
        'pointer-events-none text-label-sm text-muted tabular-nums',
        length >= SUBTASK_TITLE_MAX_LENGTH && 'text-danger',
        className,
      )}
    >
      {length}/{SUBTASK_TITLE_MAX_LENGTH}
    </span>
  )
}
