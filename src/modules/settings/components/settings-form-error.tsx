import type { SettingsFormErrorProps } from '@modules/settings/types'
import { ComponentIcon } from '@shared/components'

/** Error del servidor bajo un formulario de Ajustes. */
export function SettingsFormError({ message }: SettingsFormErrorProps) {
  return (
    <div role="alert" aria-live="assertive" className="empty:hidden">
      {message && (
        <p className="flex items-start gap-2 rounded-xl bg-danger/10 px-3 py-2.5 text-body-sm text-danger">
          <ComponentIcon name="error" filled size="sm" className="mt-0.5" />
          {message}
        </p>
      )}
    </div>
  )
}
