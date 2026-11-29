import { useState } from 'react'
import { LIST_DATE_PRESET } from '@modules/showcase/constants'
import type { ShowcaseDatePreset } from '@modules/showcase/types'
import { LIST_CATEGORY, MAP_CATEGORY_DOT, MAP_CATEGORY_LABEL } from '@modules/tasks/constants'
import type { Category } from '@modules/tasks/types'
import { ComponentChip } from '@shared/components'
import { ShowcaseSection } from './showcase-section'

export function ShowcaseChips() {
  const [datePreset, setDatePreset] = useState<ShowcaseDatePreset>('hoy')
  const [category, setCategory] = useState<Category>('trabajo')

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
        {LIST_CATEGORY.map((item) => (
          <ComponentChip
            key={item}
            appearance="ring"
            dotClassName={MAP_CATEGORY_DOT[item]}
            selected={category === item}
            onClick={() => setCategory(item)}
          >
            {MAP_CATEGORY_LABEL[item]}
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
