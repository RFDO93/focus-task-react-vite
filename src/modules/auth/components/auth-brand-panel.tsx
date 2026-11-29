import { cn } from '@core/utils'
import { LIST_AUTH_FEATURE } from '@modules/auth/constants'
import type { AuthBrandPanelProps } from '@modules/auth/types'
import { ComponentIcon } from '@shared/components'
import { AuthFeatureCard } from './auth-feature-card'

/** Panel izquierdo de las pantallas de acceso (solo desde lg). */
export function AuthBrandPanel({ className }: AuthBrandPanelProps) {
  return (
    <section aria-label="Sobre FocusTask" className={cn('flex-col items-start lg:pr-6', className)}>
      <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-soft px-3.5 py-1 text-label-sm text-primary shadow-tier1">
        <ComponentIcon name="spa" filled size="xs" />
        Espacio de productividad reflexiva
      </span>
      <p className="mb-5 text-display text-balance text-fg">Tu espacio personal de enfoque y tareas.</p>
      <p className="mb-10 max-w-xl text-body-lg text-muted">
        Claridad, ritmo deliberado y cero distracciones para organizar tu jornada con calma.
      </p>
      <ul className="flex w-full flex-col gap-4">
        {LIST_AUTH_FEATURE.map((feature) => (
          <AuthFeatureCard key={feature.title} feature={feature} />
        ))}
      </ul>
    </section>
  )
}
