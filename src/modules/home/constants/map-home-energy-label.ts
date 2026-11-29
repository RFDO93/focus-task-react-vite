import type { HomeEnergyLevel } from '@modules/home/types'

export const MAP_HOME_ENERGY_LABEL: Record<HomeEnergyLevel, string> = {
  rest: 'En calma',
  starting: 'Arrancando',
  steady: 'Sostenida',
  peak: 'En plenitud',
}
