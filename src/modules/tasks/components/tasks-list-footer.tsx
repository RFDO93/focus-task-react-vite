import { ComponentIcon, ComponentKbd } from '@shared/components'

export function TasksListFooter() {
  return (
    <footer className="mt-2 flex flex-col items-center justify-between gap-2 px-2 text-body-sm text-muted sm:flex-row">
      <span className="flex items-center gap-2">
        <ComponentIcon name="offline_pin" size="sm" className="text-success" />
        Guardado localmente en tu dispositivo
      </span>
      <span className="hidden items-center gap-4 sm:flex">
        <span>
          Atajos: <ComponentKbd>N</ComponentKbd> nueva tarea
        </span>
        <span>
          <ComponentKbd>/</ComponentKbd> buscar
        </span>
      </span>
    </footer>
  )
}
