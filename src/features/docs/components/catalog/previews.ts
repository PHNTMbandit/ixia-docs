import type { ReactElement } from 'react'
import { createElement, lazy } from 'react'

import { catalogExamples } from '@/features/docs/examples/catalog'

const CalendarExample = lazy(() => import('@/features/docs/examples/calendar')),
  componentPreviews = new Map<string, ReactElement>([
    ...Object.entries(catalogExamples),
    ['calendar', createElement(CalendarExample)],
  ])

export { componentPreviews }
