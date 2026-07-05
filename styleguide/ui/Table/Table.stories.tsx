import type { Meta, StoryObj } from '@storybook/react'

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './Table'
import { Badge } from '../Badge'

const meta: Meta<typeof Table> = {
  title: 'Primitives/Display/Table',
  component: Table,
  tags: ['used'],
  parameters: { layout: 'padded' },
}
export default meta
type Story = StoryObj<typeof Table>

const rows = [
  { id: 'LR-1001', status: 'Open', owner: 'A. Rivera' },
  { id: 'LR-1002', status: 'Staged', owner: 'J. Chen' },
  { id: 'LR-1003', status: 'Closed', owner: 'M. Patel' },
]

export const Default: Story = {
  render: () => (
    <Table>
      <TableCaption>Recent labor requests.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Request</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Owner</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((r) => (
          <TableRow key={r.id}>
            <TableCell className="font-medium">{r.id}</TableCell>
            <TableCell>
              <Badge variant="outline">{r.status}</Badge>
            </TableCell>
            <TableCell>{r.owner}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
}
