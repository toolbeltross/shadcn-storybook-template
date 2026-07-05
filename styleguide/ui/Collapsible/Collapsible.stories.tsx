import type { Meta, StoryObj } from '@storybook/react'

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from './Collapsible'

const meta: Meta<typeof Collapsible> = {
  title: 'Primitives/Display/Collapsible',
  component: Collapsible,
  tags: ['used'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof Collapsible>

export const Default: Story = {
  render: () => (
    <Collapsible className="w-80">
      <CollapsibleTrigger className="text-sm font-medium hover:underline">
        Toggle details
      </CollapsibleTrigger>
      <CollapsibleContent className="pt-2 text-sm text-muted-foreground">
        <div className="py-1">Stock shadcn/ui Collapsible (Radix).</div>
        <div className="py-1">Neutral tokens.</div>
        <div className="py-1">Open/close toggles this content region.</div>
      </CollapsibleContent>
    </Collapsible>
  ),
}
