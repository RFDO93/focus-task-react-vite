import { useLocation } from 'react-router'
import { useAuth } from '@core/hooks/use-auth'
import type { LoginFormValues } from '@modules/auth/types'
import { validateLoginForm } from '@modules/auth/utils'
import { useFormSubmit } from '@shared/hooks'

/** Inicio de sesión. Al entrar, `RoutePublic` redirige a la ruta pedida o a Inicio. */
export function useLoginPage() {
  const { login } = useAuth()
  const location = useLocation()
  const form = useFormSubmit<LoginFormValues>({
    initialValues: { email: '', password: '', remember: true },
    validate: validateLoginForm,
    submit: ({ email, password, remember }) => login({ email: email.trim(), password }, remember),
  })

  // Se conserva la ruta pedida al pasar a registro o recuperación.
  return { ...form, redirectState: location.state as unknown }
}
