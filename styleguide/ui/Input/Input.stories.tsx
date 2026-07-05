import type { Meta, StoryObj } from '@storybook/react'

import { Input } from './Input'
import { Label } from '../Label'

const meta: Meta<typeof Input> = {
  title: 'Primitives/Inputs/Input',
  component: Input,
  tags: ['used'],
  parameters: { layout: 'centered' },
  args: { placeholder: 'Email', type: 'text' },
  argTypes: {
    type: { control: 'select', options: ['text', 'email', 'password', 'number'] },
    disabled: { control: 'boolean' },
  },
}
export default meta
type Story = StoryObj<typeof Input>

export const Default: Story = { render: (a) => <Input className="w-72" {...a} /> }
export const Disabled: Story = {
  render: (a) => <Input className="w-72" {...a} disabled placeholder="Disabled" />,
}
export const Invalid: Story = {
  render: (a) => (
    <Input className="w-72" {...a} aria-invalid defaultValue="not-an-email" />
  ),
}
export const WithLabel: Story = {
  render: (a) => (
    <div className="grid w-72 gap-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" {...a} />
    </div>
  ),
}
