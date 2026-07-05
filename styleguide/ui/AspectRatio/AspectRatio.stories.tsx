import type { Meta, StoryObj } from '@storybook/react'

import { AspectRatio } from './AspectRatio'

const meta: Meta<typeof AspectRatio> = {
  title: 'Primitives/Display/AspectRatio',
  component: AspectRatio,
  tags: ['used'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof AspectRatio>

export const Default: Story = {
  render: () => (
    <AspectRatio ratio={16 / 9} className="w-80 bg-muted rounded-md">
      <img
        src="https://images.unsplash.com/photo-1535025183041-0991a977e25b?w=800"
        alt="A scenic landscape view"
        className="h-full w-full object-cover rounded-md"
      />
    </AspectRatio>
  ),
}
