import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Select from './Select.vue'

const meta: Meta<typeof Select> = {
  title: 'Formulário/Select',
  component: Select,
  args: {
    label: 'Tipo de rolê',
    placeholder: 'Escolha um tipo',
    options: [
      { value: 'churrasco', label: 'Churrasco' },
      { value: 'cinema', label: 'Cinema' },
      { value: 'praia', label: 'Praia' },
      { value: 'viagem', label: 'Viagem curta' },
      { value: 'show', label: 'Show (esgotado)', disabled: true },
    ],
  },
  render: (args) => ({
    components: { Select },
    setup: () => ({ args, valor: ref('') }),
    template: '<div style="max-width: 20rem"><Select v-bind="args" v-model="valor" /></div>',
  }),
}

export default meta
type Story = StoryObj<typeof Select>

export const Padrao: Story = { name: 'Padrão' }

export const ComAjuda: Story = {
  name: 'Com ajuda',
  args: { hint: 'Serve só para mostrar um ícone no card.' },
}

export const ComErro: Story = {
  name: 'Com erro',
  args: { error: 'Escolha um tipo.', required: true },
}

export const Desabilitado: Story = { args: { disabled: true } }
