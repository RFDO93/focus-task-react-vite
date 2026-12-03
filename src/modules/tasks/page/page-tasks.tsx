import {
  TaskActiveFiltersBar,
  TaskDeleteDialog,
  TaskFiltersToolbar,
  TaskGroupSection,
  TasksEmptyState,
  TasksListFooter,
  TasksListHeader,
} from '@modules/tasks/components'
import { useTasksPage } from '@modules/tasks/hooks'
import { ComponentButton, ComponentCard, ComponentEmptyState, ComponentSpinner } from '@shared/components'

export function PageTasks() {
  const page = useTasksPage()

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
      <title>Todas las Tareas · Focus Task</title>
      <TasksListHeader activeCount={page.activeCount} weekPercent={page.week.percent} weekCompleted={page.week.completed} />

      <TaskFiltersToolbar
        filters={page.filters}
        counts={page.counts}
        archivedCount={page.archivedCount}
        searchValue={page.searchValue}
        searchRef={page.searchRef}
        onSearchChange={page.onSearchChange}
        onSearchClear={page.onSearchClear}
        onStatusChange={page.setStatus}
        onCategoryChange={page.setCategory}
        onPriorityChange={page.setPriority}
        onSortChange={page.setSort}
        onArchivedChange={page.setArchived}
      />

      {page.hasFilters && (
        <TaskActiveFiltersBar
          filters={page.filters}
          onReset={page.resetFilters}
          onClearCategory={() => page.setCategory(null)}
        />
      )}

      {page.isLoading ? (
        <div role="status" className="flex items-center justify-center gap-2 py-16 text-body-md text-muted">
          <ComponentSpinner /> Cargando tareas…
        </div>
      ) : page.error ? (
        <ComponentCard>
          <ComponentEmptyState
            icon="cloud_off"
            title="No se pudieron cargar las tareas"
            description={page.error}
            action={<ComponentButton onClick={page.reload}>Reintentar</ComponentButton>}
          />
        </ComponentCard>
      ) : page.isEmpty ? (
        <TasksEmptyState hasFilters={page.hasFilters} onReset={page.resetFilters} onCreate={page.handleCreate} />
      ) : (
        <div className="flex flex-col gap-10">
          {page.filters.archived ? (
            <TaskGroupSection
              groupKey="archived"
              tasks={page.archivedList}
              todayKey={page.todayKey}
              onToggle={page.handleToggle}
              onOpen={page.handleOpen}
              onEdit={page.handleEdit}
              onDelete={page.requestDelete}
            />
          ) : (
            page.groups.map((group) => (
              <TaskGroupSection
                key={group.key}
                groupKey={group.key}
                tasks={group.tasks}
                todayKey={page.todayKey}
                defaultOpen={group.key === 'completed' ? page.filters.status === 'completed' || page.groups.length === 1 : undefined}
                onToggle={page.handleToggle}
                onOpen={page.handleOpen}
                onEdit={page.handleEdit}
                onDelete={page.requestDelete}
              />
            ))
          )}
        </div>
      )}

      <TasksListFooter />

      <TaskDeleteDialog
        open={page.taskToDelete !== null}
        taskTitle={page.taskToDelete?.title ?? ''}
        isDeleting={page.isDeleting}
        onCancel={page.cancelDelete}
        onConfirm={page.confirmDelete}
      />
    </div>
  )
}
