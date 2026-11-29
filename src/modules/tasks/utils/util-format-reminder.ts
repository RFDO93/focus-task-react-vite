/** "15 min antes", "1 h antes", "1 día antes" o "Sin aviso". */
export function formatReminder(minutes: number | null): string {
  if (minutes === null) return 'Sin aviso'
  if (minutes < 60) return `${minutes} min antes`
  if (minutes < 1440) return `${minutes / 60} h antes`
  const days = minutes / 1440
  return `${days} ${days === 1 ? 'día' : 'días'} antes`
}
