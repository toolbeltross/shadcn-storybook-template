import type { Meta, StoryObj } from '@storybook/react'

import { ScrollArea } from './ScrollArea'

const meta: Meta<typeof ScrollArea> = {
  title: 'Primitives/Display/ScrollArea',
  component: ScrollArea,
  tags: ['used'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ScrollArea>

export const Default: Story = {
  render: () => (
    <ScrollArea className="h-48 w-60 rounded-md border p-4">
      {Array.from({ length: 25 }).map((_, i) => (
        <div key={i} className="text-sm py-1">
          Item {i + 1}
        </div>
      ))}
    </ScrollArea>
  ),
}
