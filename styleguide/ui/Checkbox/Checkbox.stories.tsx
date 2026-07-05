import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from 'storybook/test'

import { Checkbox } from './Checkbox'
import { Label } from '../Label'

const meta: Meta<typeof Checkbox> = {
  title: 'Primitives/Inputs/Checkbox',
  component: Checkbox,
  tags: ['used'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof Checkbox>

export const Default: Story = { render: () => <Checkbox defaultChecked /> }
export const WithLabel: Story = {
  render: () => (
    <Label className="gap-2">
      <Checkbox id="terms" /> Accept terms and conditions
    </Label>
  ),
}
export const Disabled: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Checkbox disabled />
      <Checkbox disabled defaultChecked />
    </div>
  ),
}

// Interaction test: toggling flips aria-checked.
export const Toggle: Story = {
  render: () => <Checkbox aria-label="Accept" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const box = canvas.getByRole('checkbox', { name: /accept/i })
    await expect(box).not.toBeChecked()
    await userEvent.click(box)
    await expect(box).toBeChecked()
  },
}
