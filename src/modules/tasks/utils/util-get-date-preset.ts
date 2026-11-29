import { LIST_DATE_PRESET } from '@modules/tasks/constants'
import type { DatePreset } from '@modules/tasks/types'
import { resolveDatePreset } from './util-resolve-date-preset'

/** Atajo que corresponde a una fecha, o null si es una fecha personalizada. */
export function getDatePreset(dateKey: string | null, todayKey: string): DatePreset | null {
  return LIST_DATE_PRESET.find((preset) => resolveDatePreset(preset, todayKey) === (dateKey || null)) ?? null
}
