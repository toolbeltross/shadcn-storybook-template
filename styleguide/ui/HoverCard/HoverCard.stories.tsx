import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '../Button'
import { HoverCard, HoverCardContent, HoverCardTrigger } from './HoverCard'

const meta: Meta<typeof HoverCard> = {
  title: 'Primitives/Display/HoverCard',
  component: HoverCard,
  tags: ['used'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof HoverCard>

export const Default: Story = {
  render: () => (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="link">@shadcn</Button>
      </HoverCardTrigger>
      <HoverCardContent className="w-72">
        <div className="text-sm font-semibold">shadcn</div>
        <div className="text-sm text-muted-foreground">@shadcn</div>
        <p className="mt-2 text-sm">
          Beautifully designed components built with Radix UI and Tailwind CSS.
        </p>
      </HoverCardContent>
    </HoverCard>
  ),
}
