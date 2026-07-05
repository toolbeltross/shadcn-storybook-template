import type { Meta, StoryObj } from '@storybook/react'
import type { ColumnDef } from '@tanstack/react-table'
import { expect, userEvent, within } from 'storybook/test'

import { Badge } from '../../ui/Badge'
import { DataTable, SortableHeader } from './DataTable'

interface Crew {
  id: string
  name: string
  trade: string
  status: 'active' | 'invited' | 'inactive'
  jobs: number
}

const DATA: Crew[] = [
  { id: '1', name: 'Ava Brooks', trade: 'Electrical', status: 'active', jobs: 42 },
  { id: '2', name: 'Diego Ramos', trade: 'Plumbing', status: 'active', jobs: 31 },
  { id: '3', name: 'Mia Chen', trade: 'HVAC', status: 'invited', jobs: 0 },
  { id: '4', name: 'Liam Patel', trade: 'Carpentry', status: 'active', jobs: 58 },
  { id: '5', name: 'Noah Webb', trade: 'Masonry', status: 'inactive', jobs: 12 },
  { id: '6', name: 'Sofia Reyes', trade: 'Electrical', status: 'active', jobs: 27 },
  { id: '7', name: 'Ethan Cole', trade: 'Plumbing', status: 'invited', jobs: 0 },
  { id: '8', name: 'Zoe Tan', trade: 'HVAC', status: 'active', jobs: 19 },
  { id: '9', name: 'Owen Diaz', trade: 'Carpentry', status: 'active', jobs: 44 },
  { id: '10', name: 'Lily Park', trade: 'Masonry', status: 'inactive', jobs: 7 },
  { id: '11', name: 'Jack Moore', trade: 'Electrical', status: 'active', jobs: 36 },
  { id: '12', name: 'Emma Shaw', trade: 'Plumbing', status: 'active', jobs: 22 },
]

const columns: ColumnDef<Crew>[] = [
  {
    accessorKey: 'name',
    header: ({ column }) => <SortableHeader column={column}>Name</SortableHeader>,
  },
  { accessorKey: 'trade', header: 'Trade' },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => {
      const status = row.getValue('status') as Crew['status']
      const variant =
        status === 'active'
          ? 'default'
          : status === 'invited'
            ? 'secondary'
            : 'outline'
      return <Badge variant={variant}>{status}</Badge>
    },
  },
  {
    accessorKey: 'jobs',
    header: ({ column }) => <SortableHeader column={column}>Jobs</SortableHeader>,
    cell: ({ row }) => <span className="tabular-nums">{row.getValue('jobs')}</span>,
  },
]

const meta: Meta<typeof DataTable<Crew, unknown>> = {
  title: 'Composites/DataTable',
  component: DataTable,
  tags: ['reference'],
  parameters: { layout: 'padded' },
}
export default meta
type Story = StoryObj<typeof DataTable<Crew, unknown>>

export const Default: Story = {
  render: () => (
    <div className="w-[640px]">
      <DataTable columns={columns} data={DATA} pageSize={5} />
    </div>
  ),
}

export const SinglePage: Story = {
  render: () => (
    <div className="w-[640px]">
      <DataTable columns={columns} data={DATA.slice(0, 3)} pageSize={10} />
    </div>
  ),
}

export const Empty: Story = {
  render: () => (
    <div className="w-[640px]">
      <DataTable columns={columns} data={[]} pageSize={5} />
    </div>
  ),
}

// Interaction test: sort by Name, then page forward.
export const Interaction: Story = {
  render: Default.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    // Sort ascending by Name and assert the first data row.
    await userEvent.click(canvas.getByRole('button', { name: /Name/ }))
    const firstRow = canvasElement.querySelectorAll(
      '[data-slot="table-body"] [data-slot="table-row"]',
    )[0]
    await expect(firstRow).toHaveTextContent('Ava Brooks')

    // Pagination: 12 rows / pageSize 5 → page 1 shows 5 rows; Next advances.
    const next = canvas.getByRole('button', { name: 'Next' })
    await expect(next).toBeEnabled()
    await userEvent.click(next)
    await expect(canvas.getByText(/Page 2 of 3/)).toBeInTheDocument()
  },
}
