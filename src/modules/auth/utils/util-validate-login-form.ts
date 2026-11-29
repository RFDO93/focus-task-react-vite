import type { LoginFormErrors, LoginFormValues } from '@modules/auth/types'
import { validateEmail } from './util-validate-email'

/** Email válido y contraseña no vacía (la longitud la comprueba el servidor al iniciar sesión). */
export function validateLoginForm(values: LoginFormValues): LoginFormErrors {
  const errors: LoginFormErrors = {}
  const email = validateEmail(values.email)
  if (email) errors.email = email
  if (!values.password) errors.password = 'Introduce tu contraseña'
  return errors
}
