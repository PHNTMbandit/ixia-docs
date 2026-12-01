import { useNavigate, useSearch } from '@tanstack/react-router'
import { InputGroup } from 'ixia-ui-react/input-group'

function ComponentSearchInput(props: React.ComponentProps<typeof InputGroup.Input>) {
  const navigate = useNavigate(),
    search = useSearch({ from: '/docs/components/' }),
    handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      void navigate({
        from: '/docs/components/',
        search: { query: event.target.value },
      })
    }

  return (
    <InputGroup.Input
      aria-label="Filter components"
      placeholder="Filter components…"
      type="search"
      value={search.query ?? ''}
      onChange={handleChange}
      {...props}
    />
  )
}

export { ComponentSearchInput }
