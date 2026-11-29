import { useId } from 'react'
import { PASSWORD_MIN_LENGTH } from '@core/constants'
import type { SettingsChangePasswordDialogProps } from '@modules/settings/types'
import { ComponentButton, ComponentDialog, ComponentPasswordInput } from '@shared/components'
import { SettingsFormError } from './settings-form-error'

export function SettingsChangePasswordDialog({ open, form, onClose }: SettingsChangePasswordDialogProps) {
  const formId = useId()
  const { values, errors, formError, isSubmitting, onFieldChange, onSubmit } = form

  return (
    <ComponentDialog
      open={open}
      onClose={onClose}
      dismissible={!isSubmitting}
      icon="lock_reset"
      title="Cambiar contraseña"
      description="Se cerrarán tus sesiones en otros dispositivos."
      footer={
        <>
          <ComponentButton variant="ghost" onClick={onClose} disabled={isSubmitting}>
            Cancelar
          </ComponentButton>
          <ComponentButton type="submit" form={formId} loading={isSubmitting}>
            Guardar contraseña
          </ComponentButton>
        </>
      }
    >
      <form id={formId} noValidate onSubmit={onSubmit} className="flex flex-col gap-4">
        <ComponentPasswordInput
          name="currentPassword"
          label="Contraseña actual"
          autoComplete="current-password"
          value={values.currentPassword}
          onChange={(event) => onFieldChange('currentPassword', event.target.value)}
          error={errors.currentPassword}
        />
        <ComponentPasswordInput
          name="password"
          label="Contraseña nueva"
          autoComplete="new-password"
          hint={`Mínimo ${PASSWORD_MIN_LENGTH} caracteres`}
          value={values.password}
          onChange={(event) => onFieldChange('password', event.target.value)}
          error={errors.password}
        />
        <ComponentPasswordInput
          name="confirmPassword"
          label="Repite la contraseña nueva"
          autoComplete="new-password"
          value={values.confirmPassword}
          onChange={(event) => onFieldChange('confirmPassword', event.target.value)}
          error={errors.confirmPassword}
        />
        <SettingsFormError message={formError} />
      </form>
    </ComponentDialog>
  )
}
