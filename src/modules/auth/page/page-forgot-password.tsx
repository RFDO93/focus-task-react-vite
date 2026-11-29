import { MAP_ROUTE_PATH } from '@core/constants'
import { AuthCard, AuthFormError, AuthSwitchLink } from '@modules/auth/components'
import { useForgotPasswordPage } from '@modules/auth/hooks'
import { ComponentButton, ComponentIcon, ComponentInput } from '@shared/components'

export function PageForgotPassword() {
  const { values, errors, formError, isSubmitting, onFieldChange, onSubmit, sentTo, onSendAgain } =
    useForgotPasswordPage()

  const backToLogin = <AuthSwitchLink prompt="¿La recordaste?" to={MAP_ROUTE_PATH.LOGIN} label="Volver a iniciar sesión" />

  if (sentTo) {
    return (
      <AuthCard
        title="Revisa tu correo"
        description="Si existe una cuenta con ese correo, te hemos enviado un enlace para elegir una contraseña nueva."
        footer={backToLogin}
      >
        <title>Revisa tu correo · Focus Task</title>
        <div role="status" className="flex flex-col gap-5">
          <p className="flex items-start gap-3 rounded-xl bg-primary-soft p-4 text-body-md text-fg">
            <ComponentIcon name="mark_email_read" filled size="lg" className="text-primary" />
            <span>
              Enviado a <strong className="break-all">{sentTo}</strong>. El enlace caduca en 1 hora y solo se puede usar
              una vez. Mira también en la carpeta de spam.
            </span>
          </p>
          <ComponentButton variant="secondary" fullWidth onClick={onSendAgain}>
            Usar otro correo o reenviar
          </ComponentButton>
        </div>
      </AuthCard>
    )
  }

  return (
    <AuthCard
      title="Recuperar contraseña"
      description="Escribe el correo de tu cuenta y te enviaremos un enlace para restablecerla."
      footer={backToLogin}
    >
      <title>Recuperar contraseña · Focus Task</title>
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

        <AuthFormError message={formError} />

        <ComponentButton type="submit" fullWidth loading={isSubmitting} rightIcon={<ComponentIcon name="send" />}>
          {isSubmitting ? 'Enviando…' : 'Enviar enlace'}
        </ComponentButton>
      </form>
    </AuthCard>
  )
}
