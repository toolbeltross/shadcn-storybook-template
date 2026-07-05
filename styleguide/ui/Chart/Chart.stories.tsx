import type { Meta, StoryObj } from '@storybook/react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
} from 'recharts'

import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from './Chart'

const meta: Meta<typeof ChartContainer> = {
  title: 'Primitives/Display/Chart',
  component: ChartContainer,
  // 'reference' — a newer shadcn primitive kept for completeness.
  tags: ['reference'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ChartContainer>

const data = [
  { month: 'Jan', jobs: 186, quotes: 80 },
  { month: 'Feb', jobs: 305, quotes: 200 },
  { month: 'Mar', jobs: 237, quotes: 120 },
  { month: 'Apr', jobs: 273, quotes: 190 },
  { month: 'May', jobs: 209, quotes: 130 },
  { month: 'Jun', jobs: 264, quotes: 140 },
]

// Series colors come from design tokens (var(--chart-N)), not hardcoded hex.
const config = {
  jobs: { label: 'Jobs', color: 'var(--chart-1)' },
  quotes: { label: 'Quotes', color: 'var(--chart-2)' },
} satisfies ChartConfig

export const Bars: Story = {
  render: () => (
    <ChartContainer config={config} className="min-h-[200px] w-[420px]">
      <BarChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="jobs" fill="var(--color-jobs)" radius={4} />
        <Bar dataKey="quotes" fill="var(--color-quotes)" radius={4} />
      </BarChart>
    </ChartContainer>
  ),
}

export const Lines: Story = {
  render: () => (
    <ChartContainer config={config} className="min-h-[200px] w-[420px]">
      <LineChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Line
          dataKey="jobs"
          stroke="var(--color-jobs)"
          strokeWidth={2}
          dot={false}
        />
        <Line
          dataKey="quotes"
          stroke="var(--color-quotes)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ChartContainer>
  ),
}

export const Default: Story = { render: Bars.render }
