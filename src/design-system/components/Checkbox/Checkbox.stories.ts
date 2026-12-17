import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Checkbox from './Checkbox.vue'

const meta: Meta<typeof Checkbox> = {
  title: 'Formulário/Checkbox',
  component: Checkbox,
  args: { label: 'Vou levar carro' },
  render: (args) => ({
    components: { Checkbox },
    setup: () => ({ args, marcado: ref(false) }),
    template: '<Checkbox v-bind="args" v-model="marcado" />',
  }),
}

export default meta
type Story = StoryObj<typeof Checkbox>

export const Padrao: Story = { name: 'Padrão' }

export const ComAjuda: Story = { name: 'Com ajuda', args: { hint: 'Cabem 4 pessoas.' } }

export const TodosOsEstados: Story = {
  name: 'Todos os estados',
  render: () => ({
    components: { Checkbox },
    setup: () => ({ desmarcado: ref(false), marcado: ref(true) }),
    template: `
      <div style="display: grid; gap: var(--space-2)">
        <Checkbox v-model="desmarcado" label="Desmarcado" />
        <Checkbox v-model="marcado" label="Marcado" />
        <Checkbox :model-value="false" label="Desabilitado" disabled />
        <Checkbox :model-value="true" label="Marcado e desabilitado" disabled />
      </div>
    `,
  }),
}
