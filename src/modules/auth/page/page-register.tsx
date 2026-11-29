import { MAP_ROUTE_PATH, PASSWORD_MIN_LENGTH } from '@core/constants'
import { AuthCard, AuthFormError, AuthSwitchLink } from '@modules/auth/components'
import { REGISTRATION_DISABLED_MESSAGE } from '@modules/auth/constants'
import { useRegisterPage } from '@modules/auth/hooks'
import { ComponentButton, ComponentPasswordInput, ComponentCheckbox, ComponentIcon, ComponentInput } from '@shared/components'

export function PageRegister() {
  const { values, errors, formError, isSubmitting, onFieldChange, onSubmit, registrationEnabled, redirectState } =
    useRegisterPage()

  return (
    <AuthCard
      title="Crear cuenta"
      description="Empieza a organizar tu jornada. Solo necesitas un correo y una contraseña."
      footer={
        <AuthSwitchLink
          prompt="¿Ya tienes cuenta?"
          to={MAP_ROUTE_PATH.LOGIN}
          label="Iniciar sesión"
          state={redirectState}
        />
      }
    >
      <title>Crear cuenta · Focus Task</title>
      <form noValidate onSubmit={onSubmit} className="flex flex-col gap-5">
        {!registrationEnabled && (
          <p className="flex items-start gap-2 rounded-xl bg-primary-soft px-3 py-2.5 text-body-sm text-fg">
            <ComponentIcon name="info" filled size="sm" className="mt-0.5 text-primary" />
            {REGISTRATION_DISABLED_MESSAGE}
          </p>
        )}
        <ComponentInput
          name="name"
          label="Nombre (opcional)"
          placeholder="Alex"
          autoComplete="name"
          autoFocus
          leftIcon={<ComponentIcon name="person" />}
          value={values.name}
          onChange={(event) => onFieldChange('name', event.target.value)}
          error={errors.name}
        />
        <ComponentInput
          name="email"
          type="email"
          label="Correo electrónico"
          placeholder="alex@ejemplo.com"
          autoComplete="email"
          inputMode="email"
          leftIcon={<ComponentIcon name="alternate_email" />}
          value={values.email}
          onChange={(event) => onFieldChange('email', event.target.value)}
          error={errors.email}
        />
        <ComponentPasswordInput
          name="password"
          label="Contraseña"
          placeholder="••••••••"
          autoComplete="new-password"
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

        <ComponentCheckbox
          label="Recordar sesión"
          checked={values.remember}
          onChange={(event) => onFieldChange('remember', event.target.checked)}
          className="ml-[11px] pt-1"
        />

        <AuthFormError message={formError} />

        <ComponentButton
          type="submit"
          fullWidth
          loading={isSubmitting}
          rightIcon={<ComponentIcon name="arrow_forward" />}
          className="mt-1"
        >
          {isSubmitting ? 'Creando cuenta…' : 'Crear cuenta'}
        </ComponentButton>
      </form>
    </AuthCard>
  )
}
