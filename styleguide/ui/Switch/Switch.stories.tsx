import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from 'storybook/test'

import { Switch } from './Switch'
import { Label } from '../Label'

const meta: Meta<typeof Switch> = {
  title: 'Primitives/Inputs/Switch',
  component: Switch,
  tags: ['used'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof Switch>

export const Default: Story = { render: () => <Switch defaultChecked /> }
export const WithLabel: Story = {
  render: () => (
    <Label className="gap-2">
      <Switch id="airplane" /> Airplane mode
    </Label>
  ),
}
export const Disabled: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Switch disabled />
      <Switch disabled defaultChecked />
    </div>
  ),
}

// Interaction test: toggling flips aria-checked.
export const Toggle: Story = {
  render: () => <Switch aria-label="Airplane mode" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const sw = canvas.getByRole('switch', { name: /airplane mode/i })
    await expect(sw).not.toBeChecked()
    await userEvent.click(sw)
    await expect(sw).toBeChecked()
  },
}
