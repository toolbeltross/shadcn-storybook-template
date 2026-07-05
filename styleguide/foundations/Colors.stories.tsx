import type { Meta, StoryObj } from '@storybook/react'

import { SwatchGrid } from './tokens'

/**
 * Foundations / Colors — the shadcn semantic color tokens, rendered LIVE from
 * styleguide.css (this styleguide's single token source). Toggle the Theme toolbar
 * (top) to see light vs dark values.
 */
const meta: Meta = {
  title: 'Foundations/Colors',
  parameters: { layout: 'padded' },
}
export default meta
type Story = StoryObj

export const SemanticTokens: Story = {
  render: () => (
    <div>
      <SwatchGrid
        title="Surface"
        tokens={[
          'background',
          'foreground',
          'card',
          'card-foreground',
          'popover',
          'popover-foreground',
          'muted',
          'muted-foreground',
          'accent',
          'accent-foreground',
        ]}
      />
      <SwatchGrid
        title="Brand & intent"
        tokens={[
          'primary',
          'primary-foreground',
          'secondary',
          'secondary-foreground',
          'destructive',
        ]}
      />
      <SwatchGrid title="Form & lines" tokens={['border', 'input', 'ring']} />
      <SwatchGrid
        title="Chart"
        tokens={['chart-1', 'chart-2', 'chart-3', 'chart-4', 'chart-5']}
      />
      <SwatchGrid
        title="Sidebar"
        tokens={[
          'sidebar',
          'sidebar-foreground',
          'sidebar-primary',
          'sidebar-primary-foreground',
          'sidebar-accent',
          'sidebar-accent-foreground',
          'sidebar-border',
          'sidebar-ring',
        ]}
      />
    </div>
  ),
}
