import { Link } from '@tanstack/react-router'
import type { ComponentPage } from 'content-collections'
import { cn } from 'ixia-ui-react/utils'

import { ComponentCardContext } from './context'

type ComponentCardProps = React.ComponentProps<'a'> & {
  component: ComponentPage
}

function ComponentCardRoot({ component, className, ref, ...props }: ComponentCardProps) {
  return (
    <ComponentCardContext value={component}>
      <Link
        className={cn(
          'group flex aspect-video h-full flex-col overflow-hidden rounded-xl bg-surface outline outline-border transition-colors hover:outline-brand-border',
          className,
        )}
        to="/docs/components/$slug"
        params={{ slug: component.slug }}
        ref={ref}
        {...props}
      />
    </ComponentCardContext>
  )
}

export { ComponentCardRoot }
