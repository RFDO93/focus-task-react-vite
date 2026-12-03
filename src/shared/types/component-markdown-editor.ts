import type { MarkdownFormat } from '@core/types'
import type { ComponentTextareaProps } from './component-textarea'

export interface ComponentMarkdownEditorProps extends Omit<ComponentTextareaProps, 'value' | 'onChange' | 'ref'> {
  value: string
  onValueChange: (value: string) => void
}

export interface MarkdownToolbarAction {
  format: MarkdownFormat
  icon: string
  label: string
  /** Atajo con Ctrl/⌘, en minúscula. */
  shortcut?: string
}
