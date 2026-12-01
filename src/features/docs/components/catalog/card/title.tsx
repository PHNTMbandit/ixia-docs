import { cn } from 'ixia-ui-react/utils'

import { useComponentCard } from './context'

type ComponentCardTitleProps = React.ComponentProps<'span'>

export function ComponentCardTitle({ className, ref, ...props }: ComponentCardTitleProps) {
  const { title } = useComponentCard()

  return (
    <span className={cn('text-base font-medium', className)} ref={ref} {...props}>
      {title}
    </span>
  )
}
