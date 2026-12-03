import Markdown from 'react-markdown'
import type { Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { cn } from '@core/utils'
import type { ComponentMarkdownProps } from '@shared/types'

const COMPONENTS: Components = {
  a: ({ href, children }) => (
    <a href={href} target="_blank" rel="noreferrer" className="text-primary underline underline-offset-2 hover:text-primary-hover">
      {children}
    </a>
  ),
}

/** Muestra texto markdown (GFM: listas, tareas, tachado, tablas…) con los estilos de la app. */
export function ComponentMarkdown({ children, className }: ComponentMarkdownProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-1.5 wrap-anywhere',
        '[&_strong]:font-semibold [&_strong]:text-fg [&_del]:line-through',
        '[&_h1]:text-label-lg [&_h2]:text-label-lg [&_h3]:text-label-lg [&_h4]:text-label-lg [&_h1,&_h2,&_h3,&_h4]:text-fg',
        '[&_ul]:list-disc [&_ol]:list-decimal [&_ul,&_ol]:flex [&_ul,&_ol]:flex-col [&_ul,&_ol]:gap-0.5 [&_ul,&_ol]:pl-5',
        '[&_li.task-list-item]:-ml-5 [&_li.task-list-item]:list-none [&_ul.contains-task-list]:pl-5',
        '[&_input[type=checkbox]]:mr-1.5 [&_input[type=checkbox]]:align-middle [&_input[type=checkbox]]:accent-success',
        '[&_blockquote]:border-l-2 [&_blockquote]:border-border-strong [&_blockquote]:pl-3 [&_blockquote]:italic',
        '[&_code]:rounded [&_code]:bg-surface-muted [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.9em]',
        '[&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-surface-muted [&_pre]:p-3 [&_pre_code]:bg-transparent [&_pre_code]:p-0',
        '[&_table]:w-full [&_table]:border-collapse [&_td,&_th]:border [&_td,&_th]:border-border [&_td,&_th]:px-2 [&_td,&_th]:py-1',
        '[&_hr]:border-border',
        className,
      )}
    >
      <Markdown remarkPlugins={[remarkGfm]} components={COMPONENTS}>
        {children}
      </Markdown>
    </div>
  )
}
