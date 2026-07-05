import type { Meta, StoryObj } from '@storybook/react'
import { expect, screen, userEvent } from 'storybook/test'

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from './Select'

const meta: Meta<typeof Select> = {
  title: 'Primitives/Inputs/Select',
  component: Select,
  tags: ['used'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof Select>

export const Default: Story = {
  render: () => (
    <Select>
      <SelectTrigger className="w-56">
        <SelectValue placeholder="Select a trade" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Trades</SelectLabel>
          <SelectItem value="electrical">Electrical</SelectItem>
          <SelectItem value="plumbing">Plumbing</SelectItem>
          <SelectItem value="hvac">HVAC</SelectItem>
          <SelectItem value="carpentry">Carpentry</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  ),
}

// Interaction test: open the menu (portalled) and choose an option.
export const Interaction: Story = {
  render: Default.render,
  play: async ({ canvasElement }) => {
    // Use the data-slot trigger, not getByRole('combobox') — Radix also renders a
    // hidden native <select> (implicit combobox role) once a value is set, which would
    // make the role query ambiguous.
    const trigger = canvasElement.querySelector(
      '[data-slot="select-trigger"]',
    ) as HTMLElement
    await userEvent.click(trigger)
    await userEvent.click(await screen.findByRole('option', { name: 'HVAC' }))
    await expect(trigger).toHaveTextContent('HVAC')
  },
}
