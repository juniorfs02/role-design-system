import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { CalendarCheck, Vote } from '@lucide/vue'
import Badge from './Badge.vue'

const meta: Meta<typeof Badge> = {
  title: 'Exibição/Badge',
  component: Badge,
  args: { variant: 'neutral' },
  argTypes: {
    variant: {
      control: 'select',
      options: ['neutral', 'primary', 'accent', 'success', 'warning', 'danger', 'info'],
    },
    icon: { control: false },
  },
  render: (args) => ({
    components: { Badge },
    setup: () => ({ args }),
    template: '<Badge v-bind="args">Em votação</Badge>',
  }),
}

export default meta
type Story = StoryObj<typeof Badge>

export const Padrao: Story = { name: 'Padrão' }

export const ComIcone: Story = { name: 'Com ícone', args: { variant: 'primary', icon: Vote } }

export const TodasAsVariantes: Story = {
  name: 'Todas as variantes',
  render: () => ({
    components: { Badge },
    setup: () => ({ CalendarCheck, Vote }),
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: var(--space-2)">
        <Badge variant="neutral">Rascunho</Badge>
        <Badge variant="primary" :icon="Vote">Em votação</Badge>
        <Badge variant="accent">Novo</Badge>
        <Badge variant="success" :icon="CalendarCheck">Data definida</Badge>
        <Badge variant="warning">Faltam itens</Badge>
        <Badge variant="danger">Cancelado</Badge>
        <Badge variant="info">Já aconteceu</Badge>
      </div>
    `,
  }),
}
