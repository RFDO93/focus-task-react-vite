/** «Miembro desde noviembre de 2026» a partir de `User.createdAt` (ISO 8601). */
export function formatMemberSince(createdAt: string): string {
  const date = new Date(createdAt)
  if (Number.isNaN(date.getTime())) return ''
  return `Miembro desde ${new Intl.DateTimeFormat('es', { month: 'long', year: 'numeric' }).format(date)}`
}
