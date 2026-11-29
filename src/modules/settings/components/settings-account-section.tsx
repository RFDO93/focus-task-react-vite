import { getUserDisplayName } from '@core/utils'
import type { SettingsAccountSectionProps } from '@modules/settings/types'
import { ComponentAvatar, ComponentButton, ComponentIcon, ComponentInput } from '@shared/components'
import { SettingsFormError } from './settings-form-error'
import { SettingsSection } from './settings-section'

export function SettingsAccountSection({
  user,
  memberSince,
  profile,
  isProfileDirty,
  isSigningOut,
  onChangePasswordClick,
  onSignOut,
}: SettingsAccountSectionProps) {
  const { values, errors, formError, isSubmitting, onFieldChange, onSubmit } = profile
  const displayName = getUserDisplayName(user)

  return (
    <SettingsSection id="cuenta" icon="account_circle" title="Cuenta" description="Tu perfil y el acceso a FocusTask">
      <div className="flex items-center gap-3 rounded-xl bg-surface-muted p-3">
        <ComponentAvatar name={displayName} src={user.avatarUrl ?? undefined} size="lg" />
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-label-lg text-fg">{displayName}</span>
          <span className="truncate text-body-sm text-muted">{user.email}</span>
          {memberSince && <span className="text-label-sm text-subtle">{memberSince}</span>}
        </div>
      </div>

      <form noValidate onSubmit={onSubmit} className="flex flex-col gap-4">
        <ComponentInput
          name="name"
          label="Nombre"
          placeholder="¿Cómo te llamamos?"
          autoComplete="name"
          leftIcon={<ComponentIcon name="person" />}
          value={values.name}
          onChange={(event) => onFieldChange('name', event.target.value)}
          error={errors.name}
        />
        <ComponentInput
          name="avatarUrl"
          type="url"
          label="URL del avatar"
          placeholder="https://…"
          hint="Opcional. Déjalo vacío para usar tus iniciales."
          inputMode="url"
          leftIcon={<ComponentIcon name="image" />}
          value={values.avatarUrl}
          onChange={(event) => onFieldChange('avatarUrl', event.target.value)}
          error={errors.avatarUrl}
        />
        <SettingsFormError message={formError} />
        <ComponentButton type="submit" size="sm" loading={isSubmitting} disabled={!isProfileDirty} className="self-start">
          Guardar perfil
        </ComponentButton>
      </form>

      <div className="flex flex-wrap gap-2 border-t border-border pt-4">
        <ComponentButton
          variant="secondary"
          size="sm"
          leftIcon={<ComponentIcon name="lock_reset" />}
          onClick={onChangePasswordClick}
        >
          Cambiar contraseña
        </ComponentButton>
        <ComponentButton
          variant="ghost"
          size="sm"
          leftIcon={<ComponentIcon name="logout" />}
          loading={isSigningOut}
          onClick={onSignOut}
          className="text-danger"
        >
          Cerrar sesión
        </ComponentButton>
      </div>
    </SettingsSection>
  )
}
