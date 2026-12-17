import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Input from './Input.vue'

const meta: Meta<typeof Input> = {
  title: 'Formulário/Input',
  component: Input,
  args: {
    label: 'Título do rolê',
    placeholder: 'Ex.: Churrasco na casa do Jão',
  },
  argTypes: {
    type: { control: 'select', options: ['text', 'email', 'url', 'search', 'tel', 'date', 'time'] },
  },
  render: (args) => ({
    components: { Input },
    setup: () => ({ args, valor: ref('') }),
    template: '<div style="max-width: 24rem"><Input v-bind="args" v-model="valor" /></div>',
  }),
}

export default meta
type Story = StoryObj<typeof Input>

export const Padrao: Story = { name: 'Padrão' }

export const ComAjuda: Story = {
  name: 'Com ajuda',
  args: { hint: 'É o nome que a galera vai ver no convite.' },
}

export const ComContador: Story = {
  name: 'Com contador',
  args: { maxlength: 40, required: true },
}

export const ComErro: Story = {
  name: 'Com erro',
  args: { error: 'Dá um nome pro rolê.', required: true },
}

export const Desabilitado: Story = { args: { disabled: true } }

export const Data: Story = {
  args: { label: 'Data', type: 'date', placeholder: undefined },
}
