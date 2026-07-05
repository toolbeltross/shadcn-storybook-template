/**
 * AspectRatio — canonical shadcn/ui primitive (styleguide baseline).
 * Stock source: shadcn/ui `aspect-ratio` (Radix AspectRatio via the unified `radix-ui`
 * package), themed by the standard neutral tokens.
 */
import { AspectRatio as AspectRatioPrimitive } from "radix-ui"

function AspectRatio({
  ...props
}: React.ComponentProps<typeof AspectRatioPrimitive.Root>) {
  return <AspectRatioPrimitive.Root data-slot="aspect-ratio" {...props} />
}

export { AspectRatio }
