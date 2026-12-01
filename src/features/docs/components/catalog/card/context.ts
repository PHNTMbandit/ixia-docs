import type { ComponentPage } from 'content-collections'
import { createContext, use } from 'react'

const ComponentCardContext = createContext<ComponentPage | undefined>(undefined)

function useComponentCard() {
  const component = use(ComponentCardContext)
  if (!component) {
    throw new Error('Component card parts must be used within <ComponentCard>.')
  }
  return component
}

export { ComponentCardContext, useComponentCard }
