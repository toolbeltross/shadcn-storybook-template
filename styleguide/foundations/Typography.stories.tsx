import type { Meta, StoryObj } from '@storybook/react'

/**
 * Foundations / Typography — font families + type scale.
 * Fonts: --font-sans = Geist, --font-mono = Geist Mono (wired in .storybook/preview.ts
 * via @fontsource-variable); the scale is the stock Tailwind v4 type scale.
 */
const meta: Meta = {
  title: 'Foundations/Typography',
  parameters: { layout: 'padded' },
}
export default meta
type Story = StoryObj

const scale: Array<[string, string]> = [
  ['text-4xl', 'h1 · 4xl'],
  ['text-3xl', 'h2 · 3xl'],
  ['text-2xl', 'h3 · 2xl'],
  ['text-xl', 'h4 · xl'],
  ['text-lg', 'Large · lg'],
  ['text-base', 'Paragraph · base · 16/24'],
  ['text-sm', 'Small · sm · 14/20'],
  ['text-xs', 'XS · 12/16'],
]

export const TypeScale: Story = {
  render: () => (
    <div className="max-w-3xl space-y-4">
      <p className="text-muted-foreground text-sm">
        Sans: <code>--font-sans</code> = Geist · Mono: <code>--font-mono</code> = Geist Mono
      </p>
      {scale.map(([cls, label]) => (
        <div
          key={cls}
          className="border-border flex items-baseline gap-4 border-b pb-2"
        >
          <span className={`${cls} font-medium`}>The quick brown fox</span>
          <code className="text-muted-foreground ml-auto shrink-0 text-xs">
            {label} · {cls}
          </code>
        </div>
      ))}
      <div className="pt-2">
        <p className="font-mono text-sm">{'const token = "Geist Mono" // --font-mono'}</p>
      </div>
    </div>
  ),
}

export const Weights: Story = {
  render: () => (
    <div className="space-y-2">
      <p className="text-2xl font-normal">Regular · 400 — The quick brown fox</p>
      <p className="text-2xl font-medium">Medium · 500 — The quick brown fox</p>
      <p className="text-2xl font-semibold">Semibold · 600 — The quick brown fox</p>
      <p className="text-2xl font-bold">Bold · 700 — The quick brown fox</p>
    </div>
  ),
}
