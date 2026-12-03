import { useState } from 'react'
import { MAP_CATEGORY_COLOR_CLASSES } from '@modules/categories/constants'
import { LIST_DATE_PRESET, LIST_SHOWCASE_CATEGORY } from '@modules/showcase/constants'
import type { ShowcaseDatePreset } from '@modules/showcase/types'
import { ComponentChip } from '@shared/components'
import { ShowcaseSection } from './showcase-section'

export function ShowcaseChips() {
  const [datePreset, setDatePreset] = useState<ShowcaseDatePreset>('hoy')
  const [category, setCategory] = useState('trabajo')

  return (
    <ShowcaseSection title="Chips">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Fecha rápida">
        {LIST_DATE_PRESET.map((preset) => (
          <ComponentChip
            key={preset.value}
            selected={datePreset === preset.value}
            onClick={() => setDatePreset(preset.value)}
          >
            {preset.label}
          </ComponentChip>
        ))}
        <ComponentChip icon="calendar_month" selected={datePreset === 'custom'} onClick={() => setDatePreset('custom')}>
          Personalizar…
        </ComponentChip>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Categoría">
        {LIST_SHOWCASE_CATEGORY.slice(0, 4).map((item) => (
          <ComponentChip
            key={item.id}
            appearance="ring"
            dotClassName={MAP_CATEGORY_COLOR_CLASSES[item.color].dot}
            selected={category === item.id}
            onClick={() => setCategory(item.id)}
          >
            {item.name}
          </ComponentChip>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <ComponentChip count={3} selected>
          Hoy
        </ComponentChip>
        <ComponentChip count={9} selected={false}>
          Próximas
        </ComponentChip>
        <ComponentChip dotClassName="bg-priority-high" count={1} selected={false}>
          Vencidas
        </ComponentChip>
        <ComponentChip size="sm" icon="add">
          Nueva etiqueta
        </ComponentChip>
      </div>
    </ShowcaseSection>
  )
}
