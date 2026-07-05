/**
 * Sonner — canonical shadcn/ui primitive (styleguide baseline).
 * Source: shadcn/ui `sonner` — a themed wrapper around the `sonner` Toaster.
 * Themed by the standard neutral tokens.
 *
 * NOTE: the canonical shadcn source reads the theme from `next-themes`'
 * `useTheme()`. This styleguide is Vite (not Next) and toggles dark via a `.dark`
 * class on <html> (the Storybook Theme toolbar), so we derive the theme from
 * `document.documentElement.classList` and keep it in sync via a MutationObserver
 * instead. The `toast(...)` API is re-exported unchanged.
 */
import * as React from 'react'
import { Toaster as Sonner, type ToasterProps, toast } from 'sonner'

function useHtmlTheme(): ToasterProps['theme'] {
  const [theme, setTheme] = React.useState<ToasterProps['theme']>('light')

  React.useEffect(() => {
    if (typeof document === 'undefined') return
    const root = document.documentElement
    const read = () => setTheme(root.classList.contains('dark') ? 'dark' : 'light')
    read()
    const observer = new MutationObserver(read)
    observer.observe(root, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  return theme
}

function Toaster({ ...props }: ToasterProps) {
  const theme = useHtmlTheme()

  return (
    <Sonner
      theme={theme}
      className="toaster group"
      style={
        {
          '--normal-bg': 'var(--popover)',
          '--normal-text': 'var(--popover-foreground)',
          '--normal-border': 'var(--border)',
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster, toast }
