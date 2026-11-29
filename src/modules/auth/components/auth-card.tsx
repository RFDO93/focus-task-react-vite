import { useId } from 'react'
import type { AuthCardProps } from '@modules/auth/types'

/** Tarjeta del formulario de acceso: título, descripción, formulario y enlace inferior. */
export function AuthCard({ title, description, badge, footer, children }: AuthCardProps) {
  const titleId = useId()

  return (
    <section
      aria-labelledby={titleId}
      className="w-full max-w-md rounded-2xl bg-surface p-6 shadow-tier3 sm:p-10 dark:border dark:border-border"
    >
      <div className="mb-2 flex items-center justify-between gap-3">
        <h1 id={titleId} className="text-headline-md text-fg sm:text-headline-lg">
          {title}
        </h1>
        {badge}
      </div>
      <p className="mb-8 text-body-md text-muted">{description}</p>
      {children}
      {footer && <div className="mt-6 pt-2">{footer}</div>}
    </section>
  )
}
