import { useMemo, useState } from 'react'
import { getErrorMessage } from '@core/utils'
import { UNCATEGORIZED } from '@modules/categories/constants'
import type { Category } from '@modules/categories/types'
import { countTasksByCategory } from '@modules/categories/utils'
import { useTasks } from '@modules/tasks/hooks'
import { useToast } from '@shared/hooks'
import { useCategories } from './use-categories'
import { useCategoryMutations } from './use-category-mutations'

/** Página de Categorías: lista, contadores en vivo (desde las tareas), diálogos y toasts. */
export function useCategoriesPage() {
  const toast = useToast()
  const { categories, isLoading: categoriesLoading, error, status, reload } = useCategories()
  const { tasks, isLoading: tasksLoading } = useTasks()
  const { deleteCategory } = useCategoryMutations()

  /** null = cerrado; 'new' = crear; Category = editar. */
  const [formTarget, setFormTarget] = useState<Category | 'new' | null>(null)
  /** Se incrementa en cada apertura para reiniciar el estado del formulario. */
  const [formSession, setFormSession] = useState(0)
  const [deleting, setDeleting] = useState<Category | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const counts = useMemo(() => countTasksByCategory(tasks), [tasks])
  const activeTaskCount = useMemo(() => tasks.filter((task) => !task.archived).length, [tasks])

  const openForm = (target: Category | 'new') => {
    setFormSession((session) => session + 1)
    setFormTarget(target)
  }

  const confirmDelete = async () => {
    if (!deleting) return
    setIsDeleting(true)
    try {
      await deleteCategory(deleting.id)
      toast({ message: 'Categoría eliminada', icon: 'delete' })
      setDeleting(null)
    } catch (reason) {
      toast({ message: getErrorMessage(reason), tone: 'error' })
    } finally {
      setIsDeleting(false)
    }
  }

  return {
    categories,
    counts,
    uncategorizedCount: counts.get(UNCATEGORIZED.id) ?? 0,
    activeTaskCount,
    isLoading: categoriesLoading || (tasksLoading && categories.length === 0),
    error: status === 'error' ? error : null,
    reload: () => void reload(),
    formOpen: formTarget !== null,
    formSession,
    editing: formTarget === 'new' ? null : formTarget,
    openCreate: () => openForm('new'),
    openEdit: (category: Category) => openForm(category),
    closeForm: () => setFormTarget(null),
    deleting,
    deletingCount: deleting ? (counts.get(deleting.id) ?? 0) : 0,
    isDeleting,
    openDelete: setDeleting,
    closeDelete: () => {
      if (!isDeleting) setDeleting(null)
    },
    confirmDelete: () => void confirmDelete(),
  }
}
