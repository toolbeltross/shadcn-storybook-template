import type { Meta, StoryObj } from '@storybook/react'
import { expect, screen, userEvent, within } from 'storybook/test'

import { Tooltip, TooltipContent, TooltipTrigger } from './Tooltip'
import { Button } from '../Button'

const meta: Meta<typeof Tooltip> = {
  title: 'Primitives/Display/Tooltip',
  component: Tooltip,
  tags: ['used'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof Tooltip>

export const Default: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Hover me</Button>
      </TooltipTrigger>
      <TooltipContent>Add to library</TooltipContent>
    </Tooltip>
  ),
}

// Interaction test: hover the trigger and assert the (portalled) tooltip appears.
export const Interaction: Story = {
  render: Default.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.hover(canvas.getByRole('button', { name: /hover me/i }))
    await expect(await screen.findByRole('tooltip')).toHaveTextContent('Add to library')
  },
}
