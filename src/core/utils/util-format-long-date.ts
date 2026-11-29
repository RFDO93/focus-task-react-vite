const LONG_DATE_FORMAT = new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'short' })

/** "Jueves, 24 oct" */
export function formatLongDate(date: Date): string {
  const parts = LONG_DATE_FORMAT.formatToParts(date)
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? ''
  const weekday = get('weekday')
  return `${weekday.charAt(0).toUpperCase()}${weekday.slice(1)}, ${get('day')} ${get('month').replace('.', '')}`
}
