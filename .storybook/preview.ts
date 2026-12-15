import type { Preview } from '@storybook/vue3-vite'
import { withThemeByDataAttribute } from '@storybook/addon-themes'
import '../src/design-system/index.css'

const preview: Preview = {
  decorators: [
    withThemeByDataAttribute({
      themes: { claro: 'light', escuro: 'dark' },
      defaultTheme: 'claro',
      attributeName: 'data-theme',
      parentSelector: 'html',
    }),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: { test: 'error' },
  },
}

export default preview
