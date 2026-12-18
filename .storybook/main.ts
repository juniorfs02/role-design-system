import { defineMain } from '@storybook/vue3-vite/node'

export default defineMain({
  stories: ['../src/**/*.mdx', '../src/**/*.stories.ts'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-themes'],
  framework: {
    name: '@storybook/vue3-vite',
    options: {},
  },
  // Mesma ordem em que os componentes foram construídos
  storySorts: [{ order: ['Fundamentos', 'Formulário', 'Exibição', 'Sobreposição'] }],
  core: {
    disableTelemetry: true,
  },
})
