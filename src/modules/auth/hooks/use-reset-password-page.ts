import { useNavigate, useSearchParams } from 'react-router'
import { MAP_ROUTE_PATH } from '@core/constants'
import { useAuth } from '@core/hooks/use-auth'
import { resetPassword } from '@core/services'
import type { NewPasswordFormValues } from '@core/types'
import { validateNewPassword } from '@core/utils'
import { useFormSubmit, useToast } from '@shared/hooks'

/** Nueva contraseña desde el enlace del email (`?token=…`, válido 1 hora y de un solo uso). */
export function useResetPasswordPage() {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')?.trim() ?? ''
  const navigate = useNavigate()
  const toast = useToast()
  const { status, logout } = useAuth()

  const form = useFormSubmit<NewPasswordFormValues>({
    initialValues: { password: '', confirmPassword: '' },
    validate: validateNewPassword,
    submit: async ({ password }) => {
      await resetPassword({ token, newPassword: password })
      // El servidor cierra todas las sesiones: también la de este navegador, si había una.
      if (status !== 'anonymous') await logout()
      toast({ message: 'Contraseña actualizada. Inicia sesión con la nueva.', tone: 'success', icon: 'lock_reset' })
      navigate(MAP_ROUTE_PATH.LOGIN, { replace: true })
    },
  })

  return { ...form, hasToken: token !== '', onRequestNewLink: () => navigate(MAP_ROUTE_PATH.FORGOT_PASSWORD) }
}
