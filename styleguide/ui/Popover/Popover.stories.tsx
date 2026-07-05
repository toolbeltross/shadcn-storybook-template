import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '../Button'
import { Popover, PopoverContent, PopoverTrigger } from './Popover'

const meta: Meta<typeof Popover> = {
  title: 'Primitives/Display/Popover',
  component: Popover,
  tags: ['used'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof Popover>

export const Default: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent className="w-72">
        <h4 className="text-sm font-medium">Dimensions</h4>
        <p className="mt-1 text-sm text-muted-foreground">
          Set the dimensions for the layer.
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Stock shadcn neutral tokens.
        </p>
      </PopoverContent>
    </Popover>
  ),
}
