import type { Meta, StoryObj } from '@storybook/vue3-vite'
import TokensPage from './TokensPage.vue'

const meta: Meta<typeof TokensPage> = {
  title: 'Fundamentos/Tokens',
  component: TokensPage,
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta

export const Tokens: StoryObj<typeof TokensPage> = {}
