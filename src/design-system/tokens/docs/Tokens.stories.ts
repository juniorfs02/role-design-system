import type { Meta, StoryObj } from '@storybook/vue3-vite'
import TokensOverview from './TokensOverview.vue'

const meta = {
  title: 'Fundamentos/Tokens',
  component: TokensOverview,
  tags: ['!autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof TokensOverview>

export default meta

export const Tokens: StoryObj<typeof meta> = {}
