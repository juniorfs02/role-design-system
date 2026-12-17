import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { Plus, Send, Trash } from '@lucide/vue'
import Button from './Button.vue'

const meta: Meta<typeof Button> = {
  title: 'Formulário/Button',
  component: Button,
  args: {
    variant: 'primary',
    size: 'md',
    loading: false,
    disabled: false,
  },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    icon: { control: false },
  },
  render: (args) => ({
    components: { Button },
    setup: () => ({ args }),
    template: '<Button v-bind="args">Criar rolê</Button>',
  }),
}

export default meta
type Story = StoryObj<typeof Button>

export const Primario: Story = { name: 'Primário' }

export const Secundario: Story = { name: 'Secundário', args: { variant: 'secondary' } }

export const Fantasma: Story = { args: { variant: 'ghost' } }

export const Perigo: Story = {
  args: { variant: 'danger', icon: Trash },
  render: (args) => ({
    components: { Button },
    setup: () => ({ args }),
    template: '<Button v-bind="args">Excluir rolê</Button>',
  }),
}

export const ComIcone: Story = { name: 'Com ícone', args: { icon: Send } }

export const Carregando: Story = { args: { loading: true } }

export const Desabilitado: Story = { args: { disabled: true } }

export const SoIcone: Story = {
  name: 'Só ícone',
  render: () => ({
    components: { Button },
    setup: () => ({ Plus }),
    template: '<Button :icon="Plus" aria-label="Adicionar item" />',
  }),
}

export const TodosOsEstados: Story = {
  name: 'Todos os estados',
  render: () => ({
    components: { Button },
    setup: () => ({
      variantes: ['primary', 'secondary', 'ghost', 'danger'],
      tamanhos: ['sm', 'md', 'lg'],
      Plus,
    }),
    template: `
      <div style="display: grid; gap: var(--space-6)">
        <div v-for="variante in variantes" :key="variante" style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-3)">
          <Button v-for="tamanho in tamanhos" :key="tamanho" :variant="variante" :size="tamanho">Tamanho {{ tamanho }}</Button>
          <Button :variant="variante" :icon="Plus">Com ícone</Button>
          <Button :variant="variante" loading>Carregando</Button>
          <Button :variant="variante" disabled>Desabilitado</Button>
          <Button :variant="variante" :icon="Plus" aria-label="Adicionar" />
        </div>
      </div>
    `,
  }),
}
