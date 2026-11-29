import { ComponentIcon } from '@shared/components'

/** Cabecera centrada de las pantallas de acceso en móvil y tablet (bajo lg). */
export function AuthMobileBrand() {
  return (
    <div className="mb-10 flex flex-col items-center text-center lg:hidden">
      <span className="mb-4 flex size-14 items-center justify-center rounded-xl bg-primary-soft shadow-tier2">
        <span className="flex size-10 items-center justify-center rounded-lg bg-primary text-on-primary shadow-tier1">
          <ComponentIcon name="task_alt" filled size="lg" />
        </span>
      </span>
      <p className="text-headline-md text-fg">FocusTask</p>
      <p className="mt-1 text-body-md text-muted">Tu espacio personal de enfoque y tareas</p>
    </div>
  )
}
