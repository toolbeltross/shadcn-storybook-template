import type { Meta, StoryObj } from '@storybook/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { expect, userEvent, within } from 'storybook/test'

import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from './Form'
import { Button } from '../Button/Button'
import { Input } from '../Input/Input'

const meta: Meta<typeof Form> = {
  title: 'Primitives/Inputs/Form',
  component: Form,
  // 'reference' — a newer shadcn primitive kept for completeness.
  tags: ['reference'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof Form>

const schema = z.object({
  username: z.string().min(2, 'Username must be at least 2 characters.'),
})

function DemoForm() {
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { username: '' },
  })

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(() => {})}
        className="w-80 space-y-6"
      >
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="jane.doe" {...field} />
              </FormControl>
              <FormDescription>
                This is your public display name.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  )
}

export const Default: Story = {
  render: () => <DemoForm />,
}

// Interaction test: submit empty → zod validation error surfaces in FormMessage.
export const ValidationError: Story = {
  render: () => <DemoForm />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: /submit/i }))
    await expect(
      await canvas.findByText('Username must be at least 2 characters.'),
    ).toBeInTheDocument()
  },
}
