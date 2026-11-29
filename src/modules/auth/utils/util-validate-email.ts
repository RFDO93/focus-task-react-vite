import { REGEX_EMAIL } from '@modules/auth/constants'

/** Mensaje de error del email, o `undefined` si es válido. */
export function validateEmail(email: string): string | undefined {
  const value = email.trim()
  if (!value) return 'Introduce tu correo electrónico'
  if (!REGEX_EMAIL.test(value)) return 'Introduce un correo electrónico válido'
  return undefined
}
