import { LIST_CATEGORY, MAP_CATEGORY_LABEL } from '@modules/tasks/constants'
import { ComponentIcon, ComponentInput, ComponentSelect, ComponentTextarea } from '@shared/components'
import { ShowcaseSection } from './showcase-section'

const CATEGORY_OPTIONS = LIST_CATEGORY.map((category) => ({
  value: category,
  label: MAP_CATEGORY_LABEL[category],
}))

export function ShowcaseFields() {
  return (
    <ShowcaseSection title="Campos">
      <div className="grid gap-4 md:grid-cols-2">
        <ComponentInput label="Título" placeholder="¿Qué necesitas hacer?" />
        <ComponentInput label="Buscar" placeholder="Buscar tareas…" leftIcon={<ComponentIcon name="search" />} />
        <ComponentInput label="Con error" defaultValue="x" error="El título debe tener al menos 3 caracteres" />
        <ComponentSelect
          label="Categoría"
          placeholder="Selecciona una categoría"
          defaultValue=""
          hint="Ayuda a organizar tus tareas"
          options={CATEGORY_OPTIONS}
        />
        <ComponentTextarea containerClassName="md:col-span-2" label="Descripción" placeholder="Añade detalles…" />
      </div>
    </ShowcaseSection>
  )
}
