import type { Meta, StoryObj } from '@storybook/react'

import { Button } from '../Button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './Sheet'

const meta: Meta<typeof Sheet> = {
  title: 'Primitives/Display/Sheet',
  component: Sheet,
  tags: ['used'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof Sheet>

export const Default: Story = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open sheet</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Sheet title</SheetTitle>
          <SheetDescription>
            A slide-in overlay panel for secondary content and actions.
          </SheetDescription>
        </SheetHeader>
        <div className="px-4 text-sm">
          <p>This is the body of the sheet.</p>
          <p>Place forms, details, or settings here.</p>
        </div>
      </SheetContent>
    </Sheet>
  ),
}
