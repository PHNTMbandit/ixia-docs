import { cn } from 'ixia-ui-react/utils'

function ColorSwatchesRoot({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div className={cn('my-xl grid grid-cols-2 gap-md sm:grid-cols-4', className)} {...props} />
  )
}

export { ColorSwatchesRoot }
