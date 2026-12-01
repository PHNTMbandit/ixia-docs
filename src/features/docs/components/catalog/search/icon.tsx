import { MagnifyingGlassIcon } from '@phosphor-icons/react/dist/ssr'
import { InputGroup } from 'ixia-ui-react/input-group'

function ComponentSearchIcon(props: React.ComponentProps<typeof InputGroup.Addon>) {
  return (
    <InputGroup.Addon {...props}>
      <MagnifyingGlassIcon aria-hidden />
    </InputGroup.Addon>
  )
}

export { ComponentSearchIcon }
