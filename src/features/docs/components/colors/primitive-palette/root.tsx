import { cn } from 'ixia-ui-react/utils'

function PrimitivePaletteRoot({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div className="my-xl overflow-x-auto">
      <div
        className={cn(
          'grid min-w-[40rem] grid-cols-[5rem_repeat(11,minmax(0,1fr))] gap-xs',
          className,
        )}
        {...props}
      />
    </div>
  )
}

export { PrimitivePaletteRoot }
