import { createContext } from 'react'
import type { SettingsContextValue } from '@core/types'

export const SettingsContext = createContext<SettingsContextValue | null>(null)
