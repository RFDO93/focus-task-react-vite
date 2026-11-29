import { Link } from 'react-router'
import { cn } from '@core/utils'
import type { AuthSwitchLinkProps } from '@modules/auth/types'
import { FOCUS_RING } from '@shared/constants'

/** «¿No tienes cuenta? Crear cuenta» y similares. */
export function AuthSwitchLink({ prompt, to, label, state }: AuthSwitchLinkProps) {
  return (
    <p className="text-center text-body-sm text-muted">
      {prompt}{' '}
      <Link to={to} state={state} className={cn('rounded text-label-md text-primary hover:underline', FOCUS_RING)}>
        {label}
      </Link>
    </p>
  )
}
