import type { AuthFeature } from '@modules/auth/types'

/** Pilares del panel de marca de las pantallas de acceso. */
export const LIST_AUTH_FEATURE: AuthFeature[] = [
  {
    icon: 'bolt',
    iconClassName: 'text-primary',
    title: 'Rápida y sin distracciones',
    description: 'Instálala como app y tus pantallas cargan al instante, incluso con mala cobertura.',
  },
  {
    icon: 'lock',
    iconClassName: 'text-success',
    title: 'Tus tareas, en tu cuenta',
    description: 'Tus tareas y ajustes se guardan en tu cuenta y solo tú puedes verlos. Sin publicidad ni rastreo.',
  },
]
