import { cn } from 'ixia-ui-react/utils'

import { useComponentCard } from './context'

type ComponentCardDescriptionProps = React.ComponentProps<'span'>

export function ComponentCardDescription({
  className,
  ref,
  ...props
}: ComponentCardDescriptionProps) {
  const { description } = useComponentCard()

  return (
    <span className={cn('', className)} ref={ref} {...props}>
      {description}
    </span>
  )
}
