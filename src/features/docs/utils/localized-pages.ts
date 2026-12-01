import {
  allComponentPages,
  allComponentPagesJas,
  allOverviewPages,
  allOverviewPagesJas,
  allStylingPages,
  allStylingPagesJas,
} from 'content-collections'

import type { Locale } from '@/paraglide/runtime'

export function getLocalizedPages(locale: Locale) {
  if (locale === 'en') {
    return {
      components: allComponentPages,
      overview: allOverviewPages,
      styling: allStylingPages,
    }
  }

  if (locale === 'ja') {
    return {
      components: allComponentPagesJas,
      overview: allOverviewPagesJas,
      styling: allStylingPagesJas,
    }
  }

  throw new Error('Unsupported documentation locale')
}
