export type TaskTimeRemainingTone = 'neutral' | 'success' | 'warning' | 'danger'

export interface TaskTimeRemaining {
  text: string
  tone: TaskTimeRemainingTone
}
