import type { Meta, StoryObj } from '@storybook/react'

import { RadiusSwatch, ShadowSwatch } from './tokens'

/**
 * Foundations / Radius & Shadow — rendered live from the CSS custom properties.
 * The radius scale derives from --radius in styleguide.css; the shadow scale falls
 * through to the Tailwind v4 defaults.
 */
const meta: Meta = {
  title: 'Foundations/Radius & Shadow',
  parameters: { layout: 'padded' },
}
export default meta
type Story = StoryObj

export const Radius: Story = {
  render: () => (
    <div className="flex flex-wrap gap-6">
      {['xs', 'sm', 'md', 'lg', 'xl'].map((n) => (
        <RadiusSwatch key={n} name={n} />
      ))}
    </div>
  ),
}

export const Shadow: Story = {
  render: () => (
    <div className="flex flex-wrap gap-8 p-6">
      {['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'].map((n) => (
        <ShadowSwatch key={n} name={n} />
      ))}
    </div>
  ),
}
