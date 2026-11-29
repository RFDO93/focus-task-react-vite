import { useState } from 'react'
import type { FormEvent } from 'react'
import { focusFirstError, getErrorMessage, hasErrors } from '@core/utils'
import type { FormErrors, FormSubmitState, UseFormSubmitOptions } from '@shared/types'

/** Valores, errores por campo, error del servidor y envío de un formulario validado en el cliente. */
export function useFormSubmit<V extends object>({
  initialValues,
  validate,
  submit,
}: UseFormSubmitOptions<V>): FormSubmitState<V> {
  const [values, setValues] = useState<V>(initialValues)
  const [errors, setErrors] = useState<FormErrors<V>>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const onFieldChange = <K extends keyof V & string>(key: K, value: V[K]) => {
    setValues((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
    setFormError(null)
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return
    const form = event.currentTarget
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (hasErrors(nextErrors)) {
      focusFirstError(form, nextErrors)
      return
    }

    setIsSubmitting(true)
    setFormError(null)
    try {
      await submit(values)
    } catch (reason) {
      setFormError(getErrorMessage(reason))
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    values,
    errors,
    formError,
    isSubmitting,
    onFieldChange,
    onSubmit: (event: FormEvent<HTMLFormElement>) => void onSubmit(event),
    reset: () => {
      setValues(initialValues)
      setErrors({})
      setFormError(null)
    },
  }
}
