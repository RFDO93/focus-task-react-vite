import type { MarkdownEdit, MarkdownFormat, MarkdownSelection } from '@core/types'

const INLINE_MARKERS: Partial<Record<MarkdownFormat, string>> = {
  bold: '**',
  italic: '_',
  strike: '~~',
  code: '`',
}

const LINE_PREFIX: Partial<Record<MarkdownFormat, RegExp>> = {
  heading: /^#{1,6} /,
  'bullet-list': /^[-*+] (?!\[[ xX]\] )/,
  'ordered-list': /^\d+\. /,
  'task-list': /^[-*+] \[[ xX]\] /,
  quote: /^> ?/,
}

/** Cualquier marcador de bloque, para sustituirlo al cambiar de tipo de lista. */
const ANY_LINE_PREFIX = /^(#{1,6} |[-*+] \[[ xX]\] |[-*+] |\d+\. |> ?)/

const PLACEHOLDER = 'texto'

function linePrefix(format: MarkdownFormat, index: number): string {
  switch (format) {
    case 'heading':
      return '### '
    case 'bullet-list':
      return '- '
    case 'ordered-list':
      return `${index + 1}. `
    case 'task-list':
      return '- [ ] '
    default:
      return '> '
  }
}

function applyInline({ value, start, end }: MarkdownSelection, marker: string): MarkdownEdit {
  const selected = value.slice(start, end)
  const size = marker.length
  const wrappedOutside = value.slice(start - size, start) === marker && value.slice(end, end + size) === marker

  // Quitar el formato si la selección ya está envuelta (por fuera o por dentro).
  if (wrappedOutside) {
    return { from: start - size, to: end + size, text: selected, selectionStart: start - size, selectionEnd: end - size }
  }
  if (selected.length >= size * 2 && selected.startsWith(marker) && selected.endsWith(marker)) {
    const inner = selected.slice(size, -size)
    return { from: start, to: end, text: inner, selectionStart: start, selectionEnd: start + inner.length }
  }

  const inner = selected || PLACEHOLDER
  return {
    from: start,
    to: end,
    text: `${marker}${inner}${marker}`,
    selectionStart: start + size,
    selectionEnd: start + size + inner.length,
  }
}

function applyLinePrefix({ value, start, end }: MarkdownSelection, format: MarkdownFormat): MarkdownEdit {
  const from = value.lastIndexOf('\n', start - 1) + 1
  const lineEnd = value.indexOf('\n', end > start && value[end - 1] === '\n' ? end - 1 : end)
  const to = lineEnd === -1 ? value.length : lineEnd
  const lines = value.slice(from, to).split('\n')
  const pattern = LINE_PREFIX[format] as RegExp
  const allPrefixed =
    lines.some((line) => line.trim() !== '') && lines.every((line) => pattern.test(line) || line.trim() === '')

  const text = lines
    .map((line, index) => {
      if (allPrefixed) return line.replace(pattern, '')
      if (line.trim() === '' && lines.length > 1) return line
      return linePrefix(format, index) + line.replace(ANY_LINE_PREFIX, '')
    })
    .join('\n')

  // Con un cursor en una línea vacía, el cursor queda tras el marcador para seguir escribiendo.
  return { from, to, text, selectionStart: start === end ? from + text.length : from, selectionEnd: from + text.length }
}

function applyLink({ value, start, end }: MarkdownSelection): MarkdownEdit {
  const label = value.slice(start, end) || PLACEHOLDER
  const url = 'https://'
  const text = `[${label}](${url})`
  const urlStart = start + label.length + 3
  return { from: start, to: end, text, selectionStart: urlStart, selectionEnd: urlStart + url.length }
}

/** Calcula el cambio que aplica `format` sobre la selección del textarea (o lo quita si ya estaba). */
export function applyMarkdownFormat(selection: MarkdownSelection, format: MarkdownFormat): MarkdownEdit {
  const marker = INLINE_MARKERS[format]
  if (marker) return applyInline(selection, marker)
  if (format === 'link') return applyLink(selection)
  return applyLinePrefix(selection, format)
}
