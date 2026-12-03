import { useShowcaseTasks } from '@modules/showcase/hooks'
import { TaskCard } from '@modules/tasks/components'
import { MAP_TASK_GROUP_LABEL } from '@modules/tasks/constants'
import { formatTaskDue } from '@modules/tasks/utils'
import {
  ComponentBadge,
  ComponentButton,
  ComponentCard,
  ComponentEmptyState,
  ComponentIcon,
  ComponentIconButton,
  ComponentProgressRing,
  ComponentSpinner,
} from '@shared/components'
import { ShowcaseSection } from './showcase-section'

export function ShowcaseTasks() {
  const { groups, stats, isLoading, hasError, error, reload, handleToggle, handleDuplicate, handleDelete } =
    useShowcaseTasks()

  if (isLoading) {
    return (
      <ShowcaseSection title="Tareas (datos del mock)">
        <div className="flex items-center gap-2 text-body-md text-muted">
          <ComponentSpinner /> Cargando tareas…
        </div>
      </ShowcaseSection>
    )
  }

  if (hasError) {
    return (
      <ShowcaseSection title="Tareas (datos del mock)">
        <ComponentCard>
          <ComponentEmptyState
            icon="cloud_off"
            title="No se pudieron cargar las tareas"
            description={error}
            action={<ComponentButton onClick={() => void reload()}>Reintentar</ComponentButton>}
          />
        </ComponentCard>
      </ShowcaseSection>
    )
  }

  return (
    <ShowcaseSection title="Tareas (datos del mock)">
      <ComponentCard radius="lg" className="flex flex-col items-center gap-6 sm:flex-row">
        <ComponentProgressRing value={stats.progress.percent} size={112} caption="avance" aria-label="Progreso de hoy" />
        <div className="flex flex-1 flex-col gap-2">
          <div className="flex flex-wrap gap-2">
            <ComponentBadge tone="warning">🔥 {stats.streak} días en racha</ComponentBadge>
            <ComponentBadge tone="primary">{stats.counts.today} para hoy</ComponentBadge>
            {stats.counts.overdue > 0 && <ComponentBadge>{stats.counts.overdue} vencidas</ComponentBadge>}
          </div>
          <h3 className="text-headline-md text-fg">
            {stats.progress.completed} de {stats.progress.total} tareas logradas
          </h3>
          <div className="flex items-end gap-2" aria-label="Resumen semanal">
            {stats.weekly.map((day) => (
              <div key={day.dateKey} className="flex flex-col items-center gap-1">
                <span className="text-label-sm text-muted tabular-nums">{day.isFuture ? '–' : day.completed}</span>
                <span className={day.isToday ? 'text-label-md text-primary' : 'text-label-sm text-subtle'}>
                  {day.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </ComponentCard>

      {groups.length === 0 && (
        <ComponentCard>
          <ComponentEmptyState icon="task_alt" title="Sin tareas" description="Crea una desde «Abrir hoja / panel»." />
        </ComponentCard>
      )}

      {groups.map((group) => (
        <div key={group.key} className="flex flex-col gap-3">
          <h3 className="flex items-center gap-2 text-headline-sm text-fg">
            {MAP_TASK_GROUP_LABEL[group.key]}
            <ComponentBadge>{group.tasks.length}</ComponentBadge>
          </h3>
          {group.tasks.map((task) => (
            <TaskCard
              key={task.id}
              title={task.title}
              description={task.description}
              categories={task.categories}
              priority={task.priority}
              meta={
                <>
                  <ComponentIcon name="schedule" /> {formatTaskDue(task, stats.todayKey)}
                </>
              }
              completed={task.completed}
              onCompletedChange={(completed) => handleToggle(task, completed)}
              actions={
                <div className="flex">
                  <ComponentIconButton
                    aria-label="Duplicar tarea"
                    size="sm"
                    icon={<ComponentIcon name="content_copy" />}
                    onClick={() => handleDuplicate(task)}
                  />
                  <ComponentIconButton
                    aria-label="Eliminar tarea"
                    size="sm"
                    icon={<ComponentIcon name="delete" />}
                    onClick={() => handleDelete(task)}
                  />
                </div>
              }
            />
          ))}
        </div>
      ))}
    </ShowcaseSection>
  )
}
