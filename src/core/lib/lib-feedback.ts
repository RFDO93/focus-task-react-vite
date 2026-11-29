/** Respuesta sensorial: un "chime" corto con Web Audio y vibración. Ambos fallan en silencio si no hay soporte. */
export const feedback = {
  chime(): void {
    try {
      const context = new AudioContext()
      const now = context.currentTime
      ;[880, 1318.5].forEach((frequency, index) => {
        const oscillator = context.createOscillator()
        const gain = context.createGain()
        oscillator.type = 'sine'
        oscillator.frequency.value = frequency
        gain.gain.setValueAtTime(0.0001, now + index * 0.09)
        gain.gain.exponentialRampToValueAtTime(0.12, now + index * 0.09 + 0.02)
        gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.09 + 0.35)
        oscillator.connect(gain).connect(context.destination)
        oscillator.start(now + index * 0.09)
        oscillator.stop(now + index * 0.09 + 0.4)
      })
      window.setTimeout(() => void context.close(), 700)
    } catch {
      // Sin Web Audio.
    }
  },

  vibrate(pattern: number | number[] = 15): boolean {
    return typeof navigator.vibrate === 'function' && navigator.vibrate(pattern)
  },
}
