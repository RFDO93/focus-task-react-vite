import { validateNewPassword } from '@core/utils'
import type { ChangePasswordFormValues } from '@modules/settings/types'
import type { FormErrors } from '@shared/types'

/** Contraseña actual obligatoria y nueva contraseña válida, confirmada y distinta de la actual. */
export function validateChangePasswordForm(values: ChangePasswordFormValues): FormErrors<ChangePasswordFormValues> {
  const errors: FormErrors<ChangePasswordFormValues> = { ...validateNewPassword(values) }
  if (!values.currentPassword) errors.currentPassword = 'Introduce tu contraseña actual'
  else if (!errors.password && values.password === values.currentPassword) {
    errors.password = 'La nueva contraseña debe ser distinta de la actual'
  }
  return errors
}
