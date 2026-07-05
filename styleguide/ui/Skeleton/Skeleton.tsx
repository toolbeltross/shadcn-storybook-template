/**
 * Skeleton — canonical shadcn/ui primitive (styleguide baseline).
 * Stock source: shadcn/ui `skeleton` (a plain `div` placeholder), themed by the
 * standard neutral tokens. Pulse animation via Tailwind's
 * animate-pulse utility.
 */
import { cn } from '../../lib/utils'

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md bg-accent", className)}
      {...props}
    />
  )
}

export { Skeleton }
