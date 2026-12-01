import { cn } from 'ixia-ui-react/utils'

type ComponentCardHeaderProps = React.ComponentProps<'div'>

export function ComponentCardHeader({
  className,
  children,
  ref,
  ...props
}: ComponentCardHeaderProps) {
  return (
    <div
      className={cn(
        'flex items-center justify-between px-sm py-2xs transition-colors group-hover:bg-brand-container group-hover:text-brand-on-container',
        className,
      )}
      ref={ref}
      {...props}
    >
      {children}
    </div>
  )
}
