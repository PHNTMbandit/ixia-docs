import { cn } from 'ixia-ui-react/utils'

import { componentPreviews } from '../previews'
import { useComponentCard } from './context'

type ComponentPreviewProps = React.ComponentProps<'div'>

export function ComponentPreview({ children, className, ref, ...props }: ComponentPreviewProps) {
  const { slug } = useComponentCard()

  return (
    <div
      className={cn(
        'grow border-b border-border bg-surface-low transition-colors group-hover:border-brand-border group-hover:bg-brand-container-low',
        className,
      )}
      ref={ref}
      {...props}
    >
      <div
        inert
        aria-hidden="true"
        className="pointer-events-none flex h-full items-center justify-center p-lg"
      >
        {children ?? componentPreviews.get(slug)}
      </div>
    </div>
  )
}
