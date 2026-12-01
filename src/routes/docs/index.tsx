import { createFileRoute } from '@tanstack/react-router'

import { docsHead } from '@/features/docs/utils/seo'

export const Route = createFileRoute('/docs/')({
  component: IntroductionPage,
  head: ({ loaderData }) => docsHead(loaderData ?? {}),
})

function IntroductionPage() {
  return
}
