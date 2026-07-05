import type { Meta, StoryObj } from '@storybook/react'
import { expect, screen, userEvent, waitFor, within } from 'storybook/test'

import { Toaster, toast } from './Sonner'
import { Button } from '../Button/Button'

const meta: Meta<typeof Toaster> = {
  title: 'Primitives/Display/Sonner',
  component: Toaster,
  // 'reference' — a newer shadcn primitive kept for completeness.
  tags: ['reference'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof Toaster>

export const Default: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-4">
      <Button
        variant="outline"
        onClick={() =>
          toast('Job scheduled', {
            description: 'Tuesday, 9:00 AM',
            action: { label: 'Undo', onClick: () => {} },
          })
        }
      >
        Show toast
      </Button>
      <Toaster />
    </div>
  ),
}

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        <Button variant="outline" onClick={() => toast('Default message')}>
          Default
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.success('Saved successfully')}
        >
          Success
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.error('Something went wrong')}
        >
          Error
        </Button>
        <Button
          variant="outline"
          onClick={() => toast.warning('Check your input')}
        >
          Warning
        </Button>
      </div>
      <Toaster />
    </div>
  ),
}

// Interaction test: clicking the trigger fires toast(...) and the message appears
// in the portalled toaster region; sonner animates out, so assert appearance only.
export const FiresToast: Story = {
  render: Default.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: /show toast/i }))
    await waitFor(async () => {
      await expect(await screen.findByText('Job scheduled')).toBeInTheDocument()
    })
  },
}
