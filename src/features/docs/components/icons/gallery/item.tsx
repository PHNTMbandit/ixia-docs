import { Icon } from 'ixia-ui-react/icon'
import type { IconName, IconWeight } from 'ixia-ui-react/icon'

function IconGalleryItem({
  name,
  weight,
  children,
}: React.PropsWithChildren<{ name: IconName; weight?: IconWeight }>) {
  return (
    <li className="flex list-none flex-col items-center gap-xs rounded-md border border-border p-sm">
      <Icon name={name} weight={weight} className="size-lg" aria-hidden />
      <span className="truncate text-xs text-on-surface-variant">{children ?? name}</span>
    </li>
  )
}

export { IconGalleryItem }
