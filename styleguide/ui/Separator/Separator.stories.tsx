import type { Meta, StoryObj } from '@storybook/react'

import { Separator } from './Separator'

const meta: Meta<typeof Separator> = {
  title: 'Primitives/Display/Separator',
  component: Separator,
  tags: ['used'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof Separator>

export const Horizontal: Story = {
  render: () => (
    <div className="w-80">
      <div className="text-sm font-medium">shadcn/ui Styleguide</div>
      <Separator className="my-4" />
      <div className="text-sm text-muted-foreground">
        An open-source design system baseline.
      </div>
    </div>
  ),
}

export const Vertical: Story = {
  render: () => (
    <div className="flex h-5 items-center gap-4 text-sm">
      <div>Docs</div>
      <Separator orientation="vertical" />
      <div>Source</div>
      <Separator orientation="vertical" />
      <div>About</div>
    </div>
  ),
}
