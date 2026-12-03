/** Acciones de formato del editor markdown. */
export type MarkdownFormat =
  | 'bold'
  | 'italic'
  | 'strike'
  | 'code'
  | 'heading'
  | 'bullet-list'
  | 'ordered-list'
  | 'task-list'
  | 'quote'
  | 'link'

/** Texto y selección actuales del textarea. */
export interface MarkdownSelection {
  value: string
  start: number
  end: number
}

/** Reemplazo a aplicar: el rango `[from, to)` pasa a ser `text`, y luego se selecciona `[selectionStart, selectionEnd)`. */
export interface MarkdownEdit {
  from: number
  to: number
  text: string
  selectionStart: number
  selectionEnd: number
}
