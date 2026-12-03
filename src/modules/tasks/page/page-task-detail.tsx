import { TaskDeleteDialog, TaskDetailActions, TaskDetailCard, TaskPageHeader, TaskPageStatus } from '@modules/tasks/components'
import { useTaskDetailPage } from '@modules/tasks/hooks'

export function PageTaskDetail() {
  const detail = useTaskDetailPage()
  const { task } = detail

  return (
    <div className="mx-auto max-w-4xl">
      <title>{task ? `${task.title} · Focus Task` : 'Detalle de tarea · Focus Task'}</title>
      <TaskPageHeader title="Gestión de Tarea" taskId={task?.id} backHref={detail.listHref} />

      {!task ? (
        <TaskPageStatus
          isLoading={detail.isLoading}
          isNotFound={detail.isNotFound}
          error={detail.error}
          onRetry={detail.reload}
        />
      ) : (
        <div className="flex flex-col gap-4">
          <TaskDetailCard
            task={task}
            todayKey={detail.todayKey}
            now={detail.now}
            onToggle={detail.handleToggle}
            onToggleSubtask={detail.handleToggleSubtask}
            onSubtaskNoteSave={detail.handleSubtaskNoteSave}
            onSubtaskTitleSave={detail.handleSubtaskTitleSave}
            onSubtaskReorder={detail.handleSubtaskReorder}
            onSubtaskDelete={detail.handleSubtaskDelete}
            onObservationAdd={detail.handleObservationAdd}
            onObservationEdit={detail.handleObservationEdit}
            onObservationDelete={detail.handleObservationDelete}
            onDuplicate={detail.handleDuplicate}
            onRequestDelete={detail.openDelete}
            editHref={detail.editHref}
          />
          <TaskDetailActions archived={task.archived} onArchive={detail.handleArchive} onRequestDelete={detail.openDelete} />
          <TaskDeleteDialog
            open={detail.deleteOpen}
            taskTitle={task.title}
            isDeleting={detail.isDeleting}
            onCancel={detail.closeDelete}
            onConfirm={detail.handleDelete}
          />
        </div>
      )}
    </div>
  )
}
