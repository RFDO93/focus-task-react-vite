import { useState } from 'react'
import type { FormEvent } from 'react'
import { ApiError } from '@core/lib'
import { getErrorMessage } from '@core/utils'
import type { Category, CategoryFormErrors, CategoryFormValues } from '@modules/categories/types'
import { validateCategoryForm } from '@modules/categories/utils'
import { useToast } from '@shared/hooks'
import { useCategories } from './use-categories'
import { useCategoryMutations } from './use-category-mutations'

function initialValues(category: Category | null): CategoryFormValues {
  return category
    ? { name: category.name, color: category.color, icon: category.icon }
    : { name: '', color: 'indigo', icon: null }
}

/** Valores, validación y guardado del diálogo crear/editar categoría. */
export function useCategoryForm(category: Category | null, onDone: (saved: Category) => void) {
  const toast = useToast()
  const { categories } = useCategories()
  const { createCategory, updateCategory } = useCategoryMutations()
  const [values, setValues] = useState(() => initialValues(category))
  const [errors, setErrors] = useState<CategoryFormErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const setField = <K extends keyof CategoryFormValues>(key: K, value: CategoryFormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }))
    if (key === 'name') setErrors({})
    setFormError(null)
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return
    const nextErrors = validateCategoryForm(values, categories, category?.id)
    setErrors(nextErrors)
    if (nextErrors.name) {
      event.currentTarget.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      return
    }

    const input = { name: values.name.trim(), color: values.color, icon: values.icon }
    setIsSubmitting(true)
    try {
      const saved = category ? await updateCategory(category.id, input) : await createCategory(input)
      toast({ message: category ? 'Categoría actualizada' : 'Categoría creada', tone: 'success', icon: 'category' })
      onDone(saved)
    } catch (reason) {
      // 409 (nombre repetido) y 422 se muestran en el propio diálogo.
      if (reason instanceof ApiError && reason.status === 409) setErrors({ name: reason.message })
      else if (reason instanceof ApiError && reason.status === 422) setFormError(reason.message)
      else toast({ message: getErrorMessage(reason), tone: 'error' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    values,
    errors,
    formError,
    isSubmitting,
    setField,
    onSubmit: (event: FormEvent<HTMLFormElement>) => void submit(event),
  }
}
