import type { MarkdownEdit, MarkdownSelection } from '@core/types'

const LIST_ITEM = /^(\s*)([-*+] \[[ xX]\] |[-*+] |(\d+)\. )(.*)$/

/**
 * Al pulsar Enter dentro de un elemento de lista, crea el siguiente elemento.
 * Si el elemento está vacío, termina la lista. Devuelve `null` si no hay que hacer nada especial.
 */
export function continueMarkdownList({ value, start, end }: MarkdownSelection): MarkdownEdit | null {
  if (start !== end) return null
  const lineStart = value.lastIndexOf('\n', start - 1) + 1
  const match = LIST_ITEM.exec(value.slice(lineStart, start))
  if (!match) return null

  const [, indent, marker, number, content] = match
  if (content.trim() === '') {
    return { from: lineStart, to: start, text: '', selectionStart: lineStart, selectionEnd: lineStart }
  }

  const nextMarker = number ? `${Number(number) + 1}. ` : marker.replace(/\[[xX]\]/, '[ ]')
  const text = `\n${indent}${nextMarker}`
  return { from: start, to: start, text, selectionStart: start + text.length, selectionEnd: start + text.length }
}
