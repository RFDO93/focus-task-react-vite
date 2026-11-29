import { ComponentEmptyState } from '@shared/components'

/** Marcador de posición: Próximamente podrás organizar tus tareas por categorías. */
export function PageCategories() {
  return (
    <section className="mx-auto max-w-5xl">
      <title>Categorías · Focus Task</title>
      <h1 className="sr-only">Categorías</h1>
      <ComponentEmptyState icon="category" title="Categorías" description="Próximamente podrás organizar tus tareas por categorías." />
    </section>
  )
}
