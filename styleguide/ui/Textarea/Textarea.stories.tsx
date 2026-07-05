import type { Meta, StoryObj } from '@storybook/react'

import { Textarea } from './Textarea'
import { Label } from '../Label'

const meta: Meta<typeof Textarea> = {
  title: 'Primitives/Inputs/Textarea',
  component: Textarea,
  tags: ['used'],
  parameters: { layout: 'centered' },
  args: { placeholder: 'Type your message…' },
}
export default meta
type Story = StoryObj<typeof Textarea>

export const Default: Story = {
  render: (a) => <Textarea className="w-80" {...a} />,
}
export const Disabled: Story = {
  render: (a) => <Textarea className="w-80" {...a} disabled placeholder="Disabled" />,
}
export const WithLabel: Story = {
  render: (a) => (
    <div className="grid w-80 gap-2">
      <Label htmlFor="msg">Message</Label>
      <Textarea id="msg" {...a} />
    </div>
  ),
}
