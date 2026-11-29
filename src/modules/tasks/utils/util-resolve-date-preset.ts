import { addDays, parseDateKey } from '@core/utils'
import type { DatePreset } from '@modules/tasks/types'

/** Fecha (`YYYY-MM-DD`) de un atajo, o null para "Sin fecha". "Fin de semana" = próximo sábado (o hoy si ya lo es). */
export function resolveDatePreset(preset: DatePreset, todayKey: string): string | null {
  if (preset === 'none') return null
  if (preset === 'today') return todayKey
  if (preset === 'tomorrow') return addDays(todayKey, 1)
  const weekday = parseDateKey(todayKey).getDay() // 0 = domingo, 6 = sábado
  return addDays(todayKey, weekday === 0 || weekday === 6 ? 0 : 6 - weekday)
}
