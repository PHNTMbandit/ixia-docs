import { Calendar } from 'ixia-ui-react/calendar'
import type { ReactElement } from 'react'

export default function CalendarExample(): ReactElement {
  return (
    <Calendar>
      <Calendar.Panel className="w-full max-w-[18rem]">
        <Calendar.Header>November 2026</Calendar.Header>
        <Calendar.Picker mode="single" selected={new Date(2026, 10, 10)} />
      </Calendar.Panel>
    </Calendar>
  )
}
