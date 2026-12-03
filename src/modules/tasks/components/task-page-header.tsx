import { generatePath, Link, NavLink, useLocation } from 'react-router'
import { MAP_ROUTE_PATH } from '@core/constants'
import { cn } from '@core/utils'
import type { TaskPageHeaderProps } from '@modules/tasks/types'
import { ComponentIcon } from '@shared/components'
import { FOCUS_RING } from '@shared/constants'

const SWITCH_LINK = 'flex items-center gap-1 rounded-lg px-4 py-1.5 text-label-lg transition-colors'

export function TaskPageHeader({ title, taskId, backHref }: TaskPageHeaderProps) {
  // Se reenvía al cambiar entre Editar y Detalle para no perder el listado de origen.
  const { state } = useLocation()

  return (
    <header className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
      <div className="flex flex-col">
        {backHref && (
          <Link
            to={backHref}
            className={cn(
              '-ml-2 mb-2 flex w-fit items-center gap-1 rounded-lg px-2 py-1 text-label-lg text-muted transition-colors hover:bg-surface-muted hover:text-fg',
              FOCUS_RING,
            )}
          >
            <ComponentIcon name="arrow_back" size="sm" /> Volver al listado
          </Link>
        )}
        <p className="mb-1 flex items-center gap-1 text-label-sm">
          <span className="tracking-wider text-primary uppercase">Workspace • Focus Flow</span>
          <span aria-hidden className="size-1.5 rounded-full bg-success" />
          <span className="text-muted">Guardado local</span>
        </p>
        <h1 className="text-headline-lg text-fg">{title}</h1>
      </div>

      {taskId && (
        <nav aria-label="Modo de vista" className="flex items-center rounded-xl bg-surface-muted p-1 shadow-tier1">
          <NavLink
            to={generatePath(MAP_ROUTE_PATH.TASK_EDIT, { id: taskId })}
            replace
            state={state}
            className={({ isActive }) =>
              cn(SWITCH_LINK, isActive ? 'bg-surface text-primary shadow-tier1' : 'text-muted hover:text-fg', FOCUS_RING)
            }
          >
            <ComponentIcon name="edit_note" size="sm" /> Editar Tarea
          </NavLink>
          <NavLink
            to={generatePath(MAP_ROUTE_PATH.TASK_DETAIL, { id: taskId })}
            end
            replace
            state={state}
            className={({ isActive }) =>
              cn(SWITCH_LINK, isActive ? 'bg-surface text-primary shadow-tier1' : 'text-muted hover:text-fg', FOCUS_RING)
            }
          >
            <ComponentIcon name="visibility" size="sm" /> Vista de Detalle
          </NavLink>
        </nav>
      )}
    </header>
  )
}
