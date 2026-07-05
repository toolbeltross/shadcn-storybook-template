import type { Meta, StoryObj } from '@storybook/react'
import { AlertCircleIcon, CheckCircle2Icon } from 'lucide-react'

import { Alert, AlertDescription, AlertTitle } from './Alert'

const meta: Meta<typeof Alert> = {
  title: 'Primitives/Display/Alert',
  component: Alert,
  tags: ['used'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof Alert>

export const Default: Story = {
  render: () => (
    <Alert className="w-96">
      <CheckCircle2Icon />
      <AlertTitle>Heads up</AlertTitle>
      <AlertDescription>
        This is a stock shadcn alert, themed by the standard neutral tokens.
      </AlertDescription>
    </Alert>
  ),
}

export const Destructive: Story = {
  render: () => (
    <Alert variant="destructive" className="w-96">
      <AlertCircleIcon />
      <AlertTitle>Something went wrong</AlertTitle>
      <AlertDescription>
        Your changes could not be saved. Please try again.
      </AlertDescription>
    </Alert>
  ),
}
