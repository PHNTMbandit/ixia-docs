import { ROLE_TOKENS } from './constants'
import { ColorSwatchesItem } from './item'
import type { ColorTone } from './types'

function ColorSwatchesRole({ tone }: { tone: ColorTone }) {
  return ROLE_TOKENS.map((token) => (
    <ColorSwatchesItem
      key={token.name}
      kind={token.kind}
      name={`${tone}-${token.name}`}
      on={token.on && `${tone}-${token.on}`}
    />
  ))
}

export { ColorSwatchesRole }
