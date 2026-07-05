import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'
import { expect, screen, userEvent, waitFor } from 'storybook/test'

import { DatePicker } from './DatePicker'

const meta: Meta<typeof DatePicker> = {
  title: 'Composites/DatePicker',
  component: DatePicker,
  tags: ['reference'],
  parameters: { layout: 'centered' },
  args: { placeholder: 'Pick a date' },
}
export default meta
type Story = StoryObj<typeof DatePicker>

export const Default: Story = {}

export const Preselected: Story = {
  args: { date: new Date(2026, 5, 27) },
}

// Controlled usage: parent owns the date.
export const Controlled: Story = {
  render: (args) => {
    const [date, setDate] = React.useState<Date | undefined>(new Date(2026, 0, 15))
    return (
      <div className="flex flex-col items-start gap-2">
        <DatePicker {...args} date={date} onDateChange={setDate} />
        <p className="text-muted-foreground text-sm">
          Selected: {date ? date.toDateString() : '(none)'}
        </p>
      </div>
    )
  },
}

// Interaction test: open the portalled calendar, pick a day, assert the trigger updates.
export const Interaction: Story = {
  args: { date: new Date(2026, 5, 1) },
  render: (args) => {
    const [date, setDate] = React.useState<Date | undefined>(args.date)
    return <DatePicker {...args} date={date} onDateChange={setDate} />
  },
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector('button') as HTMLElement
    await userEvent.click(trigger)

    // react-day-picker renders day buttons with an accessible name; pick the 15th.
    const day = await screen.findByRole('button', { name: /15/ })
    await userEvent.click(day)

    await expect(trigger).toHaveTextContent('June 15')
    // Popover closes on select — grid animates away.
    await waitFor(() => expect(screen.queryByRole('grid')).toBeNull())
  },
}
