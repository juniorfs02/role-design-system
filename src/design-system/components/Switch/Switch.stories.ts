import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Switch from './Switch.vue'

const meta: Meta<typeof Switch> = {
  title: 'Formulário/Switch',
  component: Switch,
  args: { label: 'Avisar quando alguém votar' },
  render: (args) => ({
    components: { Switch },
    setup: () => ({ args, ligado: ref(false) }),
    template: '<Switch v-bind="args" v-model="ligado" />',
  }),
}

export default meta
type Story = StoryObj<typeof Switch>

export const Padrao: Story = { name: 'Padrão' }

export const ComAjuda: Story = {
  name: 'Com ajuda',
  args: { hint: 'Só funciona com o app aberto.' },
}

export const TodosOsEstados: Story = {
  name: 'Todos os estados',
  render: () => ({
    components: { Switch },
    setup: () => ({ desligado: ref(false), ligado: ref(true) }),
    template: `
      <div style="display: grid; gap: var(--space-2)">
        <Switch v-model="desligado" label="Desligado" />
        <Switch v-model="ligado" label="Ligado" />
        <Switch :model-value="false" label="Desabilitado" disabled />
        <Switch :model-value="true" label="Ligado e desabilitado" disabled />
      </div>
    `,
  }),
}
