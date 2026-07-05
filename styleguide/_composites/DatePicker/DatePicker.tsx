/**
 * DatePicker — composite (styleguide baseline).
 * Composes Popover + Calendar (react-day-picker) into a single-date picker.
 * Canonical shadcn/ui pattern, themed by the standard neutral tokens.
 */
import * as React from 'react'
import { format } from 'date-fns'
import { CalendarIcon } from 'lucide-react'

import { cn } from '../../lib/utils'
import { Button } from '../../ui/Button'
import { Calendar } from '../../ui/Calendar'
import { Popover, PopoverContent, PopoverTrigger } from '../../ui/Popover'

export interface DatePickerProps {
  date?: Date
  onDateChange?: (date: Date | undefined) => void
  placeholder?: string
  className?: string
}

/**
 * A single-date picker: a Popover trigger button showing the formatted date (or a
 * placeholder), opening a Calendar in single-select mode. Supports controlled or
 * uncontrolled value; selecting a day closes the popover.
 */
export function DatePicker({
  date: controlledDate,
  onDateChange,
  placeholder = 'Pick a date',
  className,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  const [internalDate, setInternalDate] = React.useState<Date | undefined>(
    undefined,
  )
  const date = controlledDate ?? internalDate

  const handleSelect = (next: Date | undefined) => {
    if (controlledDate === undefined) setInternalDate(next)
    onDateChange?.(next)
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          data-empty={!date}
          className={cn(
            'w-56 justify-start text-left font-normal data-[empty=true]:text-muted-foreground',
            className,
          )}
        >
          <CalendarIcon className="mr-2 size-4" />
          {date ? format(date, 'PPP') : <span>{placeholder}</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={date}
          onSelect={handleSelect}
          autoFocus
        />
      </PopoverContent>
    </Popover>
  )
}
