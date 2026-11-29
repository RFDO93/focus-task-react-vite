import {
  ShowcaseBadges,
  ShowcaseButtons,
  ShowcaseChips,
  ShowcaseDialogs,
  ShowcaseFields,
  ShowcaseIcons,
  ShowcaseProfile,
  ShowcaseProgress,
  ShowcaseSelection,
  ShowcaseTasks,
} from '@modules/showcase/components'
import { useShowcasePage } from '@modules/showcase/hooks'
import { ComponentSwitch } from '@shared/components'

/** Vitrina provisional de componentes (se reemplazará al construir las pantallas). */
export function PageShowcase() {
  const { isDark, toggleDark } = useShowcasePage()

  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-10 px-4 py-10 md:px-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-display-mobile text-fg md:text-display">Componentes</h1>
          <p className="text-body-lg text-muted">Focus Task · Nordic Focus & Flow</p>
        </div>
        <ComponentSwitch checked={isDark} onCheckedChange={toggleDark} label="Modo oscuro" />
      </header>

      <ShowcaseButtons />
      <ShowcaseIcons />
      <ShowcaseFields />
      <ShowcaseSelection />
      <ShowcaseChips />
      <ShowcaseBadges />
      <ShowcaseProgress />
      <ShowcaseTasks />
      <ShowcaseDialogs />
      <ShowcaseProfile />
    </main>
  )
}
