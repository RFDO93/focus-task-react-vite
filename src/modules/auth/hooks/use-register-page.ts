import { useLocation } from 'react-router'
import { useAuth } from '@core/hooks/use-auth'
import { REGISTRATION_DISABLED_MESSAGE, REGISTRATION_ENABLED } from '@modules/auth/constants'
import type { RegisterFormValues } from '@modules/auth/types'
import { validateRegisterForm } from '@modules/auth/utils'
import { useFormSubmit } from '@shared/hooks'

/**
 * Crear cuenta. Con `REGISTRATION_ENABLED` el backend crea los ajustes por defecto y devuelve ya una
 * sesión abierta; mientras esté desactivado, el formulario valida pero no llama al servicio.
 */
export function useRegisterPage() {
  const { register } = useAuth()
  const location = useLocation()
  const form = useFormSubmit<RegisterFormValues>({
    initialValues: { name: '', email: '', password: '', confirmPassword: '', remember: true },
    validate: validateRegisterForm,
    submit: async ({ name, email, password, remember }) => {
      if (!REGISTRATION_ENABLED) throw new Error(REGISTRATION_DISABLED_MESSAGE)
      const trimmedName = name.trim()
      await register({ email: email.trim(), password, ...(trimmedName ? { name: trimmedName } : {}) }, remember)
    },
  })

  return { ...form, registrationEnabled: REGISTRATION_ENABLED, redirectState: location.state as unknown }
}
