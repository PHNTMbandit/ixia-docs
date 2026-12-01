import { rehypeHighlightCodeBlocks } from '@tanstack/highlight/rehype'
import type { RehypeHighlightOptions } from '@tanstack/highlight/rehype'

import { highlighter } from './highlighter'

const highlightRehype: [typeof rehypeHighlightCodeBlocks, RehypeHighlightOptions] = [
  rehypeHighlightCodeBlocks,
  { highlighter },
]

export { highlightRehype }
