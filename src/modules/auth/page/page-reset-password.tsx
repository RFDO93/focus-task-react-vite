import { MAP_ROUTE_PATH, PASSWORD_MIN_LENGTH } from '@core/constants'
import { AuthCard, AuthFormError, AuthSwitchLink } from '@modules/auth/components'
import { useResetPasswordPage } from '@modules/auth/hooks'
import { ComponentButton, ComponentPasswordInput, ComponentIcon } from '@shared/components'

export function PageResetPassword() {
  const { values, errors, formError, isSubmitting, onFieldChange, onSubmit, hasToken, onRequestNewLink } =
    useResetPasswordPage()

  const requestNewLink = (
    <AuthSwitchLink prompt="¿El enlace no funciona?" to={MAP_ROUTE_PATH.FORGOT_PASSWORD} label="Pedir uno nuevo" />
  )

  if (!hasToken) {
    return (
      <AuthCard
        title="Enlace no válido"
        description="El enlace no es válido o ha caducado. Pide uno nuevo para restablecer tu contraseña."
        footer={<AuthSwitchLink prompt="¿La recordaste?" to={MAP_ROUTE_PATH.LOGIN} label="Iniciar sesión" />}
      >
        <title>Enlace no válido · Focus Task</title>
        <ComponentButton
          fullWidth
          leftIcon={<ComponentIcon name="mail" />}
          onClick={onRequestNewLink}
        >
          Pedir un enlace nuevo
        </ComponentButton>
      </AuthCard>
    )
  }

  return (
    <AuthCard
      title="Nueva contraseña"
      description="Elige una contraseña nueva. Por seguridad, se cerrarán todas tus sesiones abiertas."
      footer={requestNewLink}
    >
      <title>Nueva contraseña · Focus Task</title>
      <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5">
        <ComponentPasswordInput
          name="password"
          label="Contraseña nueva"
          placeholder="••••••••"
          autoComplete="new-password"
          autoFocus
          hint={`Mínimo ${PASSWORD_MIN_LENGTH} caracteres`}
          value={values.password}
          onChange={(event) => onFieldChange('password', event.target.value)}
          error={errors.password}
        />
        <ComponentPasswordInput
          name="confirmPassword"
          label="Repite la contraseña"
          placeholder="••••••••"
          autoComplete="new-password"
          value={values.confirmPassword}
          onChange={(event) => onFieldChange('confirmPassword', event.target.value)}
          error={errors.confirmPassword}
        />

        <AuthFormError message={formError} />

        <ComponentButton type="submit" fullWidth loading={isSubmitting} rightIcon={<ComponentIcon name="lock_reset" />}>
          {isSubmitting ? 'Guardando…' : 'Guardar contraseña'}
        </ComponentButton>
      </form>
    </AuthCard>
  )
}
