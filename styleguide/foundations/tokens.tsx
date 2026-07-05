/**
 * Foundations token-gallery helpers (styleguide).
 * Swatches read the LIVE computed value of each CSS custom property from
 * styleguide.css (this styleguide's single token source), and re-read on the
 * light/dark toolbar toggle (MutationObserver on <html> class). So every value shown is
 * the real resolved token, never hardcoded.
 */
import * as React from 'react'

export function useTokenValue(cssVar: string) {
  const [val, setVal] = React.useState('')
  React.useEffect(() => {
    const read = () =>
      setVal(
        getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim(),
      )
    read()
    const obs = new MutationObserver(read)
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })
    return () => obs.disconnect()
  }, [cssVar])
  return val
}

export function ColorSwatch({ token }: { token: string }) {
  const val = useTokenValue(`--${token}`)
  return (
    <div className="flex items-center gap-3">
      <div
        className="size-12 shrink-0 rounded-md border border-border shadow-xs"
        style={{ background: `var(--${token})` }}
      />
      <div className="min-w-0 leading-tight">
        <div className="text-sm font-medium">{token}</div>
        <code className="text-muted-foreground text-xs">{val || '—'}</code>
        <div className="text-muted-foreground/70 text-[11px]">bg-{token}</div>
      </div>
    </div>
  )
}

export function SwatchGrid({ title, tokens }: { title: string; tokens: string[] }) {
  return (
    <section className="mb-8">
      <h3 className="text-foreground mb-3 text-xs font-semibold tracking-wide uppercase">
        {title}
      </h3>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
        {tokens.map((t) => (
          <ColorSwatch key={t} token={t} />
        ))}
      </div>
    </section>
  )
}

export function RadiusSwatch({ name }: { name: string }) {
  const val = useTokenValue(`--radius-${name}`)
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="border-primary bg-muted size-16 border-2"
        style={{ borderRadius: `var(--radius-${name})` }}
      />
      <code className="text-muted-foreground text-xs">
        rounded-{name} · {val || '—'}
      </code>
    </div>
  )
}

export function ShadowSwatch({ name }: { name: string }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="bg-card size-16 rounded-lg"
        style={{ boxShadow: `var(--shadow-${name})` }}
      />
      <code className="text-muted-foreground text-xs">shadow-{name}</code>
    </div>
  )
}
