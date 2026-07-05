import type { Preview } from '@storybook/react-vite'
import React from 'react'

// Variable fonts so var(--font-sans)/(--font-mono) resolve (Geist — shadcn.com's baseline).
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'

// Tailwind entry + design tokens — the styleguide's single token source
// (stock shadcn neutral, oklch). See styleguide.css header for how to retheme.
import '../styleguide/styleguide.css'

const preview: Preview = {
  // Dark-mode toolbar — toggles .dark on <html> via the decorator below.
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Light / Dark mode toggle',
      defaultValue: 'light',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'light', icon: 'sun', title: 'Light' },
          { value: 'dark', icon: 'moon', title: 'Dark' },
        ],
        showName: true,
      },
    },
  },

  decorators: [
    (Story, context) => {
      const theme = (context.globals['theme'] as string) ?? 'light'
      document.documentElement.classList.toggle('dark', theme === 'dark')
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return React.createElement(Story as any)
    },
  ],

  parameters: {
    // Sidebar: Overview first, then the primitive groups.
    options: {
      storySort: {
        order: [
          'Foundations',
          ['Overview', 'Colors', 'Typography', 'Radius & Shadow'],
          'Overview',
          'Conventions',
          'Primitives',
          ['Inputs', 'Display', 'Navigation'],
          'Composites',
        ],
      },
    },

    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      test: 'todo',
    },
  },
};

export default preview;
