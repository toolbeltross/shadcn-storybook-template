import type { Meta, StoryObj } from '@storybook/react'
import { BadgeCheck } from 'lucide-react'

import { Badge } from './Badge'

const meta: Meta<typeof Badge> = {
  title: 'Primitives/Display/Badge',
  component: Badge,
  tags: ['used'],
  parameters: { layout: 'centered' },
  args: { children: 'Badge', variant: 'default' },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'destructive', 'outline'],
    },
  },
}
export default meta
type Story = StoryObj<typeof Badge>

export const Default: Story = {}
export const Secondary: Story = { args: { variant: 'secondary', children: 'Secondary' } }
export const Destructive: Story = { args: { variant: 'destructive', children: 'Destructive' } }
export const Outline: Story = { args: { variant: 'outline', children: 'Outline' } }
export const WithIcon: Story = {
  args: {
    children: (
      <>
        <BadgeCheck /> Verified
      </>
    ),
  },
}
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  ),
}
