import type { AuthFormErrorProps } from '@modules/auth/types'
import { ComponentIcon } from '@shared/components'

/** Error devuelto por el servidor (credenciales, límite de intentos, sin conexión…). */
export function AuthFormError({ message }: AuthFormErrorProps) {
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
