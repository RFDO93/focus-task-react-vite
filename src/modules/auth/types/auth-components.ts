import type { ReactNode } from 'react'
import type { AuthFeature } from './auth-feature'

export interface AuthCardProps {
  title: string
  description: string
  /** Etiqueta pequeña junto al título (p. ej. la versión). */
  badge?: ReactNode
  /** Pie bajo la tarjeta (enlace a otra pantalla de acceso). */
  footer?: ReactNode
  children: ReactNode
}

export interface AuthFeatureCardProps {
  feature: AuthFeature
}

export interface AuthFormErrorProps {
  message: string | null
}

export interface AuthSwitchLinkProps {
  prompt: string
  to: string
  label: string
  /** `state` de navegación a conservar (la ruta a la que volver tras entrar). */
  state?: unknown
}

export interface AuthBrandPanelProps {
  className?: string
}
