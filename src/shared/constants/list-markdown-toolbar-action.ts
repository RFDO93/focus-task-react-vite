import type { MarkdownToolbarAction } from '@shared/types'

/** Botones de la barra del editor markdown, en orden; `null` = separador. */
export const LIST_MARKDOWN_TOOLBAR_ACTION: (MarkdownToolbarAction | null)[] = [
  { format: 'bold', icon: 'format_bold', label: 'Negrita', shortcut: 'b' },
  { format: 'italic', icon: 'format_italic', label: 'Cursiva', shortcut: 'i' },
  { format: 'strike', icon: 'strikethrough_s', label: 'Tachado' },
  { format: 'code', icon: 'code', label: 'Código' },
  null,
  { format: 'heading', icon: 'title', label: 'Encabezado' },
  { format: 'bullet-list', icon: 'format_list_bulleted', label: 'Lista' },
  { format: 'ordered-list', icon: 'format_list_numbered', label: 'Lista numerada' },
  { format: 'task-list', icon: 'checklist', label: 'Lista de tareas' },
  { format: 'quote', icon: 'format_quote', label: 'Cita' },
  { format: 'link', icon: 'link', label: 'Enlace', shortcut: 'k' },
]
