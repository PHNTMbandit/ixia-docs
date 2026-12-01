const SITE_NAME = 'Ixia UI'

interface DocsHeadOptions {
  title?: string
  description?: string
}

export function docsHead({ title, description }: DocsHeadOptions) {
  let fullTitle = SITE_NAME
  if (title) {
    fullTitle = `${title} — ${SITE_NAME}`
  }

  const meta: Record<string, string>[] = [
    { title: fullTitle },
    { content: fullTitle, property: 'og:title' },
    { content: 'website', property: 'og:type' },
    { content: SITE_NAME, property: 'og:site_name' },
    { content: 'summary', name: 'twitter:card' },
    { content: fullTitle, name: 'twitter:title' },
  ]

  if (description) {
    meta.push(
      { content: description, name: 'description' },
      { content: description, property: 'og:description' },
      { content: description, name: 'twitter:description' },
    )
  }

  return { meta }
}
