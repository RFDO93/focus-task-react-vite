import type { ShowcaseSectionProps } from '@modules/showcase/types'

export function ShowcaseSection({ title, children }: ShowcaseSectionProps) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-headline-md text-fg">{title}</h2>
      {children}
    </section>
  )
}
