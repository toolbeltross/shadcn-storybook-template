import type { Meta, StoryObj } from '@storybook/react'
import { expect, userEvent, within } from 'storybook/test'

import { Tabs, TabsContent, TabsList, TabsTrigger } from './Tabs'

const meta: Meta<typeof Tabs> = {
  title: 'Primitives/Navigation/Tabs',
  component: Tabs,
  tags: ['used'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof Tabs>

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="overview" className="w-80">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="text-muted-foreground p-2 text-sm">
        Overview panel.
      </TabsContent>
      <TabsContent value="activity" className="text-muted-foreground p-2 text-sm">
        Activity panel.
      </TabsContent>
      <TabsContent value="settings" className="text-muted-foreground p-2 text-sm">
        Settings panel.
      </TabsContent>
    </Tabs>
  ),
}

// Interaction test: clicking a tab switches the visible panel.
export const SwitchTabs: Story = {
  render: () => (
    <Tabs defaultValue="overview" className="w-80">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="p-2 text-sm">
        Overview panel.
      </TabsContent>
      <TabsContent value="activity" className="p-2 text-sm">
        Activity panel.
      </TabsContent>
    </Tabs>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('tab', { name: 'Activity' }))
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Activity panel')
  },
}
