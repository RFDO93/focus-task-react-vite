import { useState } from 'react'
import type { FormEvent } from 'react'
import { getErrorMessage, toDateKey } from '@core/utils'
import type { HomeQuickAddValues } from '@modules/home/types'
import { useTaskMutations } from '@modules/tasks/hooks'
import { useToast } from '@shared/hooks'

const INITIAL_VALUES: HomeQuickAddValues = { title: '', category: null, priority: 'medium', dueTime: '' }

/** Formulario de alta rápida: crea la tarea con fecha de hoy. */
export function useHomeQuickAdd(onDone: () => void) {
  const toast = useToast()
  const { createTask } = useTaskMutations()
  const [values, setValues] = useState(INITIAL_VALUES)
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const onChange = <K extends keyof HomeQuickAddValues>(key: K, value: HomeQuickAddValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }))
    if (key === 'title') setError(null)
  }

  const reset = () => {
    setValues(INITIAL_VALUES)
    setError(null)
  }

  const close = () => {
    reset()
    onDone()
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const title = values.title.trim()
    if (!title) {
      setError('Escribe qué quieres hacer')
      return
    }
    setIsSubmitting(true)
    try {
      await createTask({
        title,
        // El alta rápida elige una sola categoría.
        categories: values.category ? [values.category] : [],
        priority: values.priority,
        dueDate: toDateKey(),
        dueTime: values.dueTime || null,
      })
      toast({ message: 'Tarea añadida a Hoy', tone: 'success' })
      close()
    } catch (reason) {
      toast({ message: getErrorMessage(reason), tone: 'error' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return { values, onChange, error, isSubmitting, onSubmit, close }
}
