import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { applyMarkdownFormat, cn, continueMarkdownList } from '@core/utils'
import type { MarkdownEdit, MarkdownFormat } from '@core/types'
import { LIST_MARKDOWN_TOOLBAR_ACTION } from '@shared/constants'
import type { ComponentMarkdownEditorProps } from '@shared/types'
import { ComponentIcon } from './component-icon'
import { ComponentIconButton } from './component-icon-button'
import { ComponentMarkdown } from './component-markdown'
import { ComponentTextarea } from './component-textarea'

type EditorTab = 'write' | 'preview'

const SHORTCUTS = new Map(
  LIST_MARKDOWN_TOOLBAR_ACTION.flatMap((action) => (action?.shortcut ? [[action.shortcut, action.format] as const] : [])),
)

/** Textarea con barra de formato markdown (negrita, listas, enlaces…) y pestaña de vista previa. */
export function ComponentMarkdownEditor({
  value,
  onValueChange,
  onKeyDown,
  className,
  containerClassName,
  placeholder = 'Escribe en markdown…',
  ...props
}: ComponentMarkdownEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [tab, setTab] = useState<EditorTab>('write')

  /** Aplica el cambio con `insertText` para conservar el deshacer nativo; si no está disponible, por estado. */
  const applyEdit = (edit: MarkdownEdit) => {
    const textarea = textareaRef.current
    if (!textarea) return
    textarea.focus()
    textarea.setSelectionRange(edit.from, edit.to)
    const inserted =
      edit.text === '' ? document.execCommand('delete') : document.execCommand('insertText', false, edit.text)
    if (!inserted) onValueChange(value.slice(0, edit.from) + edit.text + value.slice(edit.to))
    requestAnimationFrame(() => textarea.setSelectionRange(edit.selectionStart, edit.selectionEnd))
  }

  const format = (markdownFormat: MarkdownFormat) => {
    const textarea = textareaRef.current
    if (!textarea) return
    applyEdit(
      applyMarkdownFormat(
        { value: textarea.value, start: textarea.selectionStart, end: textarea.selectionEnd },
        markdownFormat,
      ),
    )
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented) return
    const textarea = event.currentTarget
    const selection = { value: textarea.value, start: textarea.selectionStart, end: textarea.selectionEnd }

    if ((event.metaKey || event.ctrlKey) && !event.shiftKey && !event.altKey) {
      const shortcut = SHORTCUTS.get(event.key.toLowerCase())
      if (shortcut) {
        event.preventDefault()
        format(shortcut)
      }
      return
    }
    if (event.key === 'Enter' && !event.shiftKey && !event.altKey) {
      const edit = continueMarkdownList(selection)
      if (edit) {
        event.preventDefault()
        applyEdit(edit)
      }
    }
  }

  const isPreview = tab === 'preview'

  return (
    <div
      className={cn(
        'flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition-[border-color,box-shadow] duration-150',
        'focus-within:border-primary focus-within:ring-[3px] focus-within:ring-focus-ring',
        containerClassName,
      )}
    >
      <div className="flex flex-wrap items-center gap-0.5 border-b border-border px-1 py-1">
        <div role="tablist" aria-label="Modo del editor" className="mr-1 flex gap-0.5">
          {(['write', 'preview'] as const).map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={tab === item}
              onClick={() => setTab(item)}
              className={cn(
                'rounded-lg px-2.5 py-1.5 text-label-sm transition-colors',
                tab === item ? 'bg-primary-soft text-primary' : 'text-muted hover:bg-surface-muted hover:text-fg',
              )}
            >
              {item === 'write' ? 'Escribir' : 'Vista previa'}
            </button>
          ))}
        </div>
        {!isPreview &&
          LIST_MARKDOWN_TOOLBAR_ACTION.map((action, index) =>
            action ? (
              <ComponentIconButton
                key={action.format}
                aria-label={action.label}
                title={action.shortcut ? `${action.label} (Ctrl+${action.shortcut.toUpperCase()})` : action.label}
                size="sm"
                icon={<ComponentIcon name={action.icon} />}
                // Evita que el botón robe el foco y se pierda la selección del textarea.
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => format(action.format)}
                className="size-8!"
              />
            ) : (
              <span key={`separator-${index}`} aria-hidden="true" className="mx-0.5 h-5 w-px bg-border" />
            ),
          )}
      </div>

      {isPreview ? (
        <div className="min-h-24 px-3 py-2 text-body-sm text-fg">
          {value.trim() ? (
            <ComponentMarkdown>{value}</ComponentMarkdown>
          ) : (
            <p className="text-subtle">Nada que previsualizar.</p>
          )}
        </div>
      ) : (
        <ComponentTextarea
          ref={textareaRef}
          value={value}
          placeholder={placeholder}
          onChange={(event) => onValueChange(event.target.value)}
          onKeyDown={handleKeyDown}
          className={cn(
            'min-h-24! rounded-none! border-0! px-3! py-2! text-body-sm! ring-0! focus:ring-0!',
            className,
          )}
          {...props}
        />
      )}
    </div>
  )
}
