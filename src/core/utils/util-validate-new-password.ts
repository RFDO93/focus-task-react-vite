import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from '@core/constants'
import type { NewPasswordFormErrors, NewPasswordFormValues } from '@core/types'

/** Contraseña nueva de 8–128 caracteres y confirmación idéntica (registro, restablecer y cambiar). */
export function validateNewPassword({ password, confirmPassword }: NewPasswordFormValues): NewPasswordFormErrors {
  const errors: NewPasswordFormErrors = {}
  if (password.length < PASSWORD_MIN_LENGTH) errors.password = `Mínimo ${PASSWORD_MIN_LENGTH} caracteres`
  else if (password.length > PASSWORD_MAX_LENGTH) errors.password = `Máximo ${PASSWORD_MAX_LENGTH} caracteres`
  if (!confirmPassword) errors.confirmPassword = 'Repite la contraseña'
  else if (confirmPassword !== password) errors.confirmPassword = 'Las contraseñas no coinciden'
  return errors
}
