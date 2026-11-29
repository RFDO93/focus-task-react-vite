import type { User } from '@core/types'

/** Nombre a mostrar: el del perfil o, si está vacío, el email. */
export function getUserDisplayName(user: Pick<User, 'name' | 'email'> | null): string {
  if (!user) return ''
  return user.name.trim() || user.email
}
