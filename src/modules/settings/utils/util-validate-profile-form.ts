import { USER_NAME_MAX_LENGTH } from '@core/constants'
import type { ProfileFormValues } from '@modules/settings/types'
import type { FormErrors } from '@shared/types'

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

/** Nombre ≤ 60 caracteres y avatar vacío o URL `http(s)` (reglas de `PATCH /auth/me`). */
export function validateProfileForm(values: ProfileFormValues): FormErrors<ProfileFormValues> {
  const errors: FormErrors<ProfileFormValues> = {}
  if (values.name.trim().length > USER_NAME_MAX_LENGTH) errors.name = `Máximo ${USER_NAME_MAX_LENGTH} caracteres`
  const avatarUrl = values.avatarUrl.trim()
  if (avatarUrl && !isHttpUrl(avatarUrl)) errors.avatarUrl = 'Introduce una URL que empiece por http:// o https://'
  return errors
}
