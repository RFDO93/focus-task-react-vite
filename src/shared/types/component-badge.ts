import type { ComponentPropsWithRef } from 'react'

export type ComponentBadgeTone = 'neutral' | 'primary' | 'success' | 'warning'

export interface ComponentBadgeProps extends ComponentPropsWithRef<'span'> {
  tone?: ComponentBadgeTone
}
