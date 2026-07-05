import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * cn — the canonical shadcn/ui class-merge helper.
 * Composes conditional classes (clsx) then resolves Tailwind conflicts (tailwind-merge).
 * Verbatim from the shadcn/ui registry.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
