export interface NewPasswordFormValues {
  password: string
  confirmPassword: string
}

export type NewPasswordFormErrors = Partial<Record<'password' | 'confirmPassword', string>>
