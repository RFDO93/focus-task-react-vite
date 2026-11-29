import { USER_NAME_MAX_LENGTH } from '@core/constants'
import { validateNewPassword } from '@core/utils'
import type { RegisterFormErrors, RegisterFormValues } from '@modules/auth/types'
import { validateEmail } from './util-validate-email'


/** Nombre opcional (≤ 60), email válido y contraseña nueva confirmada. */
export function validateRegisterForm(values: RegisterFormValues): RegisterFormErrors {
  const errors: RegisterFormErrors = { ...validateNewPassword(values) }
  if (values.name.trim().length > USER_NAME_MAX_LENGTH) errors.name = `Máximo ${USER_NAME_MAX_LENGTH} caracteres`
  const email = validateEmail(values.email)
  if (email) errors.email = email
  return errors
}
