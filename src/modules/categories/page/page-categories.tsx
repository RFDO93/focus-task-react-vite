import {
  CategoriesGrid,
  CategoriesHeader,
  CategoryDeleteDialog,
  CategoryFormDialog,
} from '@modules/categories/components'
import { useCategoriesPage } from '@modules/categories/hooks'
import { ComponentFab, ComponentIcon } from '@shared/components'

/** Gestión de categorías: crear, editar y eliminar. */
export function PageCategories() {
  const page = useCategoriesPage()

  return (
    <section className="mx-auto max-w-5xl">
      <title>Categorías · Focus Task</title>
      <CategoriesHeader
        categoryCount={page.categories.length}
        taskCount={page.activeTaskCount}
        onCreate={page.openCreate}
      />
      <CategoriesGrid
        categories={page.categories}
        counts={page.counts}
        uncategorizedCount={page.uncategorizedCount}
        isLoading={page.isLoading}
        error={page.error}
        onRetry={page.reload}
        onCreate={page.openCreate}
        onEdit={page.openEdit}
        onDelete={page.openDelete}
      />

      <ComponentFab
        fixed={false}
        icon={<ComponentIcon name="add" />}
        aria-label="Nueva categoría"
        title="Nueva categoría"
        onClick={page.openCreate}
        className="fixed right-[max(1.5rem,env(safe-area-inset-right))] bottom-[calc(1.5rem+env(safe-area-inset-bottom))] z-40 lg:hidden"
      />

      <CategoryFormDialog
        key={page.formSession}
        open={page.formOpen}
        category={page.editing}
        onClose={page.closeForm}
      />
      <CategoryDeleteDialog
        category={page.deleting}
        taskCount={page.deletingCount}
        isDeleting={page.isDeleting}
        onConfirm={page.confirmDelete}
        onClose={page.closeDelete}
      />
    </section>
  )
}
