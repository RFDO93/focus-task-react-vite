import { categoriesStore, tasksStore } from '@core/store'
import {
  createCategory as createCategoryService,
  deleteCategory as deleteCategoryService,
  updateCategory as updateCategoryService,
} from '@modules/categories/services'
import type { Category, CreateCategoryRequest, UpdateCategoryRequest } from '@modules/categories/types'

function setCategories(update: (categories: Category[]) => Category[]) {
  categoriesStore.setState((state) => ({ ...state, categories: update(state.categories) }))
}

async function createCategory(input: CreateCategoryRequest): Promise<Category> {
  const category = await createCategoryService(input)
  setCategories((categories) => [...categories, category])
  return category
}

/** Optimista: aplica el cambio en la caché y lo revierte si el servicio falla. */
async function updateCategory(id: string, changes: UpdateCategoryRequest): Promise<Category> {
  const previous = categoriesStore.getState().categories
  setCategories((categories) => categories.map((item) => (item.id === id ? { ...item, ...changes } : item)))
  try {
    const category = await updateCategoryService(id, changes)
    setCategories((categories) => categories.map((item) => (item.id === id ? category : item)))
    return category
  } catch (error) {
    setCategories(() => previous)
    throw error
  }
}

/** Optimista sobre categorías y tareas: se quita la categoría de sus tareas. Si falla, revierte ambas. */
async function deleteCategory(id: string): Promise<void> {
  const previousCategories = categoriesStore.getState().categories
  const previousTasks = tasksStore.getState().tasks
  setCategories((categories) => categories.filter((item) => item.id !== id))
  tasksStore.setState((state) => ({
    ...state,
    tasks: state.tasks.map((task) =>
      task.categories.includes(id) ? { ...task, categories: task.categories.filter((item) => item !== id) } : task,
    ),
  }))
  try {
    await deleteCategoryService(id)
  } catch (error) {
    setCategories(() => previousCategories)
    tasksStore.setState((state) => ({ ...state, tasks: previousTasks }))
    throw error
  }
}

/** Operaciones de escritura sobre categorías (servicio + caché). */
export function useCategoryMutations() {
  return { createCategory, updateCategory, deleteCategory }
}
