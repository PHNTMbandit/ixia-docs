import { CodeBlock } from 'ixia-ui-react/code-block'
import type { CodeBlockValue } from 'ixia-ui-react/code-block'
import { Children, isValidElement } from 'react'

import { CodeExampleContext } from './code-example-context'
import { ContentCodeExamplePreview } from './code-example-preview'

interface ContentCodeExampleProps {
  code: string
  children?: React.ReactNode
}

function isPreview(slot: React.ReactNode) {
  return isValidElement(slot) && slot.type === ContentCodeExamplePreview
}

function getItems({ children, code }: ContentCodeExampleProps): CodeBlockValue[] {
  const slots = Children.toArray(children)
  return [
    {
      code,
      content: slots.filter(isPreview),
      id: 'preview',
      label: 'Preview',
      windowVariant: 'graph',
    },
    {
      code,
      content: (
        <CodeExampleContext value>{slots.filter((slot) => !isPreview(slot))}</CodeExampleContext>
      ),
      id: 'code',
      label: 'Code',
      windowVariant: 'primary',
    },
  ]
}

function ContentCodeExampleRoot(props: ContentCodeExampleProps) {
  return (
    <CodeBlock items={getItems(props)} defaultValue="preview" className="my-md">
      <CodeBlock.Header>
        <CodeBlock.Tabs />
        <CodeBlock.Copy />
      </CodeBlock.Header>
      <CodeBlock.Window />
    </CodeBlock>
  )
}

export { ContentCodeExampleRoot, type ContentCodeExampleProps }
