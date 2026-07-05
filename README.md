# shadcn-storybook-template

A **clone-and-run Storybook 10 workshop for the canonical [shadcn/ui](https://ui.shadcn.com) library** — React 19 + Tailwind CSS v4, with the stock shadcn **neutral** tokens.

- **45 primitives** under `styleguide/ui/` (Accordion → Tooltip) + **3 composites** (`Combobox`, `DatePicker`, `DataTable`)
- **Folder-per-component**: component source + CSF3 stories + a curated **MDX docs page** + barrel export
- **`play()` interaction tests** in-story for the interactive primitives (Button, Checkbox, Switch, Select, Dialog, Tabs, Tooltip, …) — visible in the Interactions panel
- **Accessibility addon** (`@storybook/addon-a11y`) runs axe on every story
- **Dark-mode toolbar** (`.dark` class toggle) and live **Foundations** token galleries (colors, typography, radius & shadow)

Most shadcn + Storybook projects publish *stories only*. This template ships the whole workshop: bundled component source, docs pages, interaction tests, and a themable token layer — clone it, `npm install`, and you have a working design-system styleguide.

## Quickstart

```bash
git clone https://github.com/toolbeltross/shadcn-storybook-template.git
cd shadcn-storybook-template
npm install
npm run storybook     # → http://localhost:6006
```

Static build:

```bash
npm run build-storybook   # → storybook-static/
```

Typecheck:

```bash
npm run typecheck
```

## Versions

| Piece | Version |
|---|---|
| Storybook (`@storybook/react-vite`) | 10.4.x |
| React / ReactDOM | 19.1.x |
| Tailwind CSS (`@tailwindcss/vite`) | 4.2.x |
| Radix UI (`radix-ui` + `@radix-ui/react-*`) | 1.x / current |
| TypeScript | 5.7.x |
| Vite | 8.1.x |

## How theming works

Components reference **semantic Tailwind utilities** (`bg-primary`, `text-foreground`, `border-input`, …) that are backed by CSS custom properties. All tokens are defined **once** in [`styleguide/styleguide.css`](styleguide/styleguide.css):

```
:root  { --primary: oklch(…); … }                      /* light values      */
.dark  { --primary: oklch(…); … }                      /* dark overrides    */
@theme inline { --color-primary: var(--primary); … }   /* Tailwind wiring   */
```

Values are verbatim from the shadcn registry [neutral theme](https://ui.shadcn.com/r/colors/neutral.json).

**To retheme:** override the custom properties in `styleguide.css`, or add your own override stylesheet and import it *after* `styleguide.css` in `.storybook/preview.ts`. No component changes needed — the Foundations pages read computed values live, so your overrides show up immediately.

## Layout

```
.storybook/            # Storybook config (main.ts, preview.ts)
styleguide/
  ui/<Name>/           # 45 primitives — <Name>.tsx + stories + .mdx + index.ts
  _composites/         # Combobox, DatePicker, DataTable
  foundations/         # live token galleries (colors, type, radius/shadow)
  lib/utils.ts         # cn() helper (clsx + tailwind-merge)
  styleguide.css       # THE token source (Tailwind v4 entry)
  Overview.mdx         # sidebar landing page
  CONVENTIONS.mdx      # authoring conventions
scripts/with-wasi.mjs  # optional Windows workaround (see below)
```

## Relationship to shadcn/ui

Component source is adapted from the MIT-licensed [shadcn/ui registry](https://ui.shadcn.com) — essentially verbatim, themed only through the token layer. What this template adds is the **Storybook shell around it**: the runnable app, per-component MDX docs, interaction tests, a11y wiring, and the token galleries. It is not affiliated with shadcn or the Storybook team.

## Troubleshooting: Windows Smart App Control

On Windows machines with **Smart App Control (SAC) enforced**, Storybook's module resolver (`oxc-resolver`) ships an unsigned native binary that SAC blocks, which crashes `storybook dev`/`storybook build`. The optional WASI variant routes around it by forcing the WASM binding:

```bash
npm run setup:wasi      # one-time: force-install the wasm32-wasi binding
npm run storybook:wasi  # dev via WASM resolver
npm run build:wasi      # build via WASM resolver
```

If SAC is not enforced on your machine, ignore this section — the standard scripts are the default.

## Status

This is a **point-in-time snapshot (July 2026)** of the shadcn/ui baseline on Storybook 10 / React 19 / Tailwind v4. Upstream moves fast; PRs that bump versions or add missing primitives are welcome.

## License

[MIT](LICENSE) — component design © [shadcn/ui](https://github.com/shadcn-ui/ui) (MIT).
