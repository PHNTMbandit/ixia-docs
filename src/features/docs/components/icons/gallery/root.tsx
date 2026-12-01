import { cn } from 'ixia-ui-react/utils'

function IconGalleryRoot({ className, ...props }: React.ComponentProps<'ul'>) {
  return (
    <ul
      className={cn(
        'my-xl grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-xs p-0',
        className,
      )}
      {...props}
    />
  )
}

export { IconGalleryRoot }
