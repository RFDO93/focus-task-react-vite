import { Link } from 'react-router'
import { MAP_ROUTE_PATH } from '@core/constants'
import { cn } from '@core/utils'
import { AuthCard, AuthFormError, AuthSwitchLink } from '@modules/auth/components'
import { REGISTRATION_ENABLED } from '@modules/auth/constants'
import { useLoginPage } from '@modules/auth/hooks'
import { ComponentButton, ComponentPasswordInput, ComponentCheckbox, ComponentIcon, ComponentInput, ComponentKbd } from '@shared/components'
import { FOCUS_RING } from '@shared/constants'

export function PageLogin() {
  const { values, errors, formError, isSubmitting, onFieldChange, onSubmit, redirectState } = useLoginPage()

  return (
    <AuthCard
      title="Iniciar Sesión"
      description="Introduce tus credenciales para acceder a tus tareas."
      footer={
        REGISTRATION_ENABLED && (
          <AuthSwitchLink
            prompt="¿No tienes cuenta?"
            to={MAP_ROUTE_PATH.REGISTER}
            label="Crear cuenta"
            state={redirectState}
          />
        )
      }
    >
      <title>Iniciar sesión · Focus Task</title>
      <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5">
        <ComponentInput
          name="email"
          type="email"
          label="Correo electrónico"
          placeholder="alex@ejemplo.com"
          autoComplete="email"
          inputMode="email"
          autoFocus
          leftIcon={<ComponentIcon name="alternate_email" />}
          value={values.email}
          onChange={(event) => onFieldChange('email', event.target.value)}
          error={errors.email}
        />
        <ComponentPasswordInput
          name="password"
          label="Contraseña"
          placeholder="••••••••"
          autoComplete="current-password"
          value={values.password}
          onChange={(event) => onFieldChange('password', event.target.value)}
          error={errors.password}
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <ComponentCheckbox
            label="Recordar sesión"
            checked={values.remember}
            onChange={(event) => onFieldChange('remember', event.target.checked)}
            className="ml-[11px]"
          />
          <Link
            to={MAP_ROUTE_PATH.FORGOT_PASSWORD}
            className={cn('rounded text-label-md text-primary hover:underline', FOCUS_RING)}
          >
            ¿Olvidaste tu contraseña?
          </Link>
        </div>

        <AuthFormError message={formError} />

        <ComponentButton
          type="submit"
          fullWidth
          loading={isSubmitting}
          rightIcon={<ComponentIcon name="arrow_forward" />}
          className="mt-1"
        >
          {isSubmitting ? 'Accediendo…' : 'Iniciar Sesión'}
        </ComponentButton>

        <p className="hidden items-center justify-center gap-1.5 text-label-sm text-subtle sm:flex">
          <ComponentIcon name="keyboard" size="xs" />
          Presiona <ComponentKbd>Enter ↵</ComponentKbd> para acceder
        </p>
      </form>
    </AuthCard>
  )
}
