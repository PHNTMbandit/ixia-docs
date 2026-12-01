import { highlighter } from '@/features/highlight/utils/highlighter'

interface HighlightedCodeProps {
  code: string
  language: string
}

function HighlightedCode({ code, language }: HighlightedCodeProps) {
  const html = highlighter.highlightToHtml(code, { lang: language })

  return <div className="overflow-x-auto" dangerouslySetInnerHTML={{ __html: html }} />
}

export { HighlightedCode }
