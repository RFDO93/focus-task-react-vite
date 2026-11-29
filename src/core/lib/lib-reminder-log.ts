import { REMINDER_LOG_KEY } from '@core/constants'

const MAX_ENTRIES = 200

function read(): string[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(REMINDER_LOG_KEY) ?? '[]')
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : []
  } catch {
    return []
  }
}

/** Registro de avisos ya mostrados (`id@fireAt`), para no repetirlos entre recargas o pestañas. */
export const reminderLog = {
  has: (key: string) => read().includes(key),
  add(key: string) {
    try {
      localStorage.setItem(REMINDER_LOG_KEY, JSON.stringify([...read().filter((item) => item !== key), key].slice(-MAX_ENTRIES)))
    } catch {
      // Sin almacenamiento: como mucho se repetirá un aviso.
    }
  },
}
