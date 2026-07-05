import type { Meta, StoryObj } from '@storybook/react'

import { Progress } from './Progress'

const meta: Meta<typeof Progress> = {
  title: 'Primitives/Display/Progress',
  component: Progress,
  tags: ['used'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof Progress>

export const Default: Story = {
  render: () => <Progress value={60} className="w-60" />,
}

export const Steps: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Progress value={30} className="w-60" />
      <Progress value={60} className="w-60" />
      <Progress value={90} className="w-60" />
    </div>
  ),
}
