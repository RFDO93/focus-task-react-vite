export interface LoginFormValues {
  email: string
  password: string
  remember: boolean
}

export type LoginFormErrors = Partial<Record<'email' | 'password', string>>

export interface RegisterFormValues {
  name: string
  email: string
  password: string
  confirmPassword: string
  remember: boolean
}

export type RegisterFormErrors = Partial<Record<'name' | 'email' | 'password' | 'confirmPassword', string>>

export interface ForgotPasswordFormErrors {
  email?: string
}
