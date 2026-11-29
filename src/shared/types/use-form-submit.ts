import type { FormEvent } from 'react'

export type FormErrors<V> = Partial<Record<keyof V & string, string>>

export interface UseFormSubmitOptions<V> {
  initialValues: V
  validate: (values: V) => FormErrors<V>
  /** Envía el formulario ya validado; si rechaza, su mensaje queda en `formError`. */
  submit: (values: V) => Promise<void>
}

export interface FormSubmitState<V> {
  values: V
  errors: FormErrors<V>
  /** Error del servidor (o de red) del último envío. */
  formError: string | null
  isSubmitting: boolean
  onFieldChange: <K extends keyof V & string>(key: K, value: V[K]) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  /** Vuelve a los valores iniciales y limpia los errores. */
  reset: () => void
}
