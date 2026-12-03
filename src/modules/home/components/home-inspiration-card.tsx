import { ComponentCard, ComponentIcon } from '@shared/components'

/** Tarjeta de inspiración. Usa un fondo ilustrado hasta tener imágenes propias (decisión pendiente). */
export function HomeInspirationCard() {
  return (
    <ComponentCard padding="none" className="group overflow-hidden">
      <div
        aria-hidden
        className="flex h-32 items-center justify-center bg-gradient-to-br from-primary-soft via-surface-muted to-cat-emerald-bg transition-transform duration-500 group-hover:scale-105"
      >
        <ComponentIcon name="local_florist" className="text-5xl text-primary/60" />
      </div>
      <div className="flex flex-col gap-1.5 p-4">
        <span className="text-label-sm tracking-wider text-primary uppercase">Espacio &amp; Mente</span>
        <h2 className="text-headline-sm text-fg">Despeja tu mesa de trabajo</h2>
        <p className="text-body-sm text-muted">
          Un entorno físico sereno reduce el estrés y preserva la atención para las tareas prioritarias del día.
        </p>
      </div>
    </ComponentCard>
  )
}
