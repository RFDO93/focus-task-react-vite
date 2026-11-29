import { cn } from '@core/utils'
import {
  HomeGreeting,
  HomeInspirationCard,
  HomeProgressCard,
  HomeQuickAddDialog,
  HomeShortcutsCard,
  HomeTaskFilters,
  HomeTaskList,
  HomeWeeklySummary,
} from '@modules/home/components'
import { useHomePage } from '@modules/home/hooks'
import { ComponentFab, ComponentIcon } from '@shared/components'

export function PageHome() {
  const home = useHomePage()

  return (
    <>
      <title>Hoy · Focus Task</title>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className={cn('flex min-w-0 flex-col gap-6', home.zenMode ? 'xl:col-span-8 xl:col-start-3' : 'xl:col-span-8')}>
          <HomeGreeting
            greeting={home.greeting}
            dateLabel={home.dateLabel}
            remaining={home.remaining}
            zenMode={home.zenMode}
            onToggleZen={home.toggleZen}
          />
          {!home.zenMode && (
            <HomeProgressCard
              progress={home.progress}
              streak={home.streak}
              deltaVsYesterday={home.deltaVsYesterday}
              quote={home.quote}
              energy={home.energy}
            />
          )}
          <section aria-label="Tareas de hoy" className="flex flex-col gap-3">
            <HomeTaskFilters
              filter={home.filter}
              onFilterChange={home.setFilter}
              counts={home.counts}
              sort={home.sort}
              onSortChange={home.setSort}
            />
            <HomeTaskList
              tasks={home.visibleTasks}
              todayKey={home.todayKey}
              isLoading={home.isLoading}
              error={home.error}
              isEmpty={home.isEmpty}
              filter={home.filter}
              zenMode={home.zenMode}
              onRetry={home.reload}
              onToggle={home.handleToggle}
              onSnooze={home.handleSnooze}
              onOpen={home.handleOpen}
              onQuickAdd={home.openQuickAdd}
            />
          </section>
        </div>

        {!home.zenMode && (
          <aside aria-label="Resumen" className="flex flex-col gap-6 xl:col-span-4">
            <HomeWeeklySummary days={home.weekly} />
            <HomeInspirationCard />
            <HomeShortcutsCard />
          </aside>
        )}
      </div>

      {/* En móvil el botón + de la barra inferior ya cumple esta función. */}
      <div className="hidden lg:block">
        <ComponentFab
          icon={<ComponentIcon name="add" />}
          label="Nueva Tarea"
          onClick={home.openQuickAdd}
          className="lg:right-10 lg:bottom-8"
        />
      </div>
      <HomeQuickAddDialog open={home.quickAddOpen} onClose={home.closeQuickAdd} />
    </>
  )
}
