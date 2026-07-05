import type { Meta, StoryObj } from '@storybook/react'
import { Check, Plus } from 'lucide-react'
import { expect, fn, userEvent, within } from 'storybook/test'

import { Button } from './Button'

const meta: Meta<typeof Button> = {
  title: 'Primitives/Inputs/Button',
  component: Button,
  tags: ['used'],
  parameters: { layout: 'centered' },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'destructive', 'outline', 'ghost', 'link'],
    },
    size: { control: 'select', options: ['default', 'sm', 'lg', 'icon'] },
    disabled: { control: 'boolean' },
  },
  args: { children: 'Button', variant: 'default', size: 'default' },
}
export default meta
type Story = StoryObj<typeof Button>

export const Default: Story = {}
export const Secondary: Story = { args: { variant: 'secondary', children: 'Secondary' } }
export const Destructive: Story = { args: { variant: 'destructive', children: 'Delete' } }
export const Outline: Story = { args: { variant: 'outline', children: 'Outline' } }
export const Ghost: Story = { args: { variant: 'ghost', children: 'Ghost' } }
export const Link: Story = { args: { variant: 'link', children: 'Link' } }

export const WithIcon: Story = {
  args: {
    children: (
      <>
        <Check /> Confirm
      </>
    ),
  },
}

export const IconOnly: Story = {
  args: { size: 'icon', children: <Plus />, 'aria-label': 'Add' },
}

// Interaction test (runs via @storybook/addon-vitest in `npm run test:styleguide`).
export const Clickable: Story = {
  args: { children: 'Click me', onClick: fn() },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: /click me/i }))
    await expect(args.onClick).toHaveBeenCalled()
  },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="destructive">Destructive</Button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="link">Link</Button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button size="sm">Small</Button>
        <Button size="default">Default</Button>
        <Button size="lg">Large</Button>
        <Button size="icon" aria-label="Add">
          <Plus />
        </Button>
      </div>
    </div>
  ),
}
