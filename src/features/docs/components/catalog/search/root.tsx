import { InputGroup } from 'ixia-ui-react/input-group'
import { cn } from 'ixia-ui-react/utils'

function ComponentSearchRoot({ className, ...props }: React.ComponentProps<typeof InputGroup>) {
  return <InputGroup variant="secondary" className={cn('max-w-1/2', className)} {...props} />
}

export { ComponentSearchRoot }
