import type { Priority } from './task'

export interface PrioritySelectorProps {
  value: Priority
  onValueChange: (value: Priority) => void
  className?: string
}
