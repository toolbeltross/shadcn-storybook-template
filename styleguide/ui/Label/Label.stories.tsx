import type { Meta, StoryObj } from '@storybook/react'

import { Label } from './Label'
import { Checkbox } from '../Checkbox'

const meta: Meta<typeof Label> = {
  title: 'Primitives/Inputs/Label',
  component: Label,
  tags: ['used'],
  parameters: { layout: 'centered' },
  args: { children: 'Email address' },
}
export default meta
type Story = StoryObj<typeof Label>

export const Default: Story = {}
export const WithCheckbox: Story = {
  render: () => (
    <Label className="gap-2">
      <Checkbox /> Accept terms and conditions
    </Label>
  ),
}
