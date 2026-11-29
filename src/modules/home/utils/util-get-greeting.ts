/** Saludo según la hora local. */
export function getGreeting(date: Date): string {
  const hour = date.getHours()
  if (hour >= 6 && hour < 13) return '¡Buenos días!'
  if (hour >= 13 && hour < 20) return '¡Buenas tardes!'
  return '¡Buenas noches!'
}
