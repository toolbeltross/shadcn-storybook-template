import type { Meta, StoryObj } from '@storybook/react'
import * as React from 'react'
import { expect, screen, userEvent, waitFor } from 'storybook/test'

import { Combobox, type ComboboxOption } from './Combobox'

const TRADES: ComboboxOption[] = [
  { value: 'electrical', label: 'Electrical' },
  { value: 'plumbing', label: 'Plumbing' },
  { value: 'hvac', label: 'HVAC' },
  { value: 'carpentry', label: 'Carpentry' },
  { value: 'masonry', label: 'Masonry' },
]

const meta: Meta<typeof Combobox> = {
  title: 'Composites/Combobox',
  component: Combobox,
  tags: ['reference'],
  parameters: { layout: 'centered' },
  args: {
    options: TRADES,
    placeholder: 'Select a trade…',
    searchPlaceholder: 'Search trades…',
  },
}
export default meta
type Story = StoryObj<typeof Combobox>

export const Default: Story = {}

export const Preselected: Story = {
  args: { value: 'hvac' },
}

// Controlled usage: parent owns the value.
export const Controlled: Story = {
  render: (args) => {
    const [value, setValue] = React.useState('plumbing')
    return (
      <div className="flex flex-col items-start gap-2">
        <Combobox {...args} value={value} onValueChange={setValue} />
        <p className="text-muted-foreground text-sm">Selected: {value || '(none)'}</p>
      </div>
    )
  },
}

// Interaction test: open the portalled popover, filter via search, choose an option.
export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector(
      '[role="combobox"]',
    ) as HTMLElement
    await userEvent.click(trigger)

    const input = await screen.findByPlaceholderText('Search trades…')
    await userEvent.type(input, 'hva')

    const option = await screen.findByRole('option', { name: 'HVAC' })
    await userEvent.click(option)

    await expect(trigger).toHaveTextContent('HVAC')
    // Popover closes on select — assert the search input animates away.
    await waitFor(() =>
      expect(screen.queryByPlaceholderText('Search trades…')).toBeNull(),
    )
  },
}
