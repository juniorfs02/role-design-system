import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Textarea from './Textarea.vue'

const meta: Meta<typeof Textarea> = {
  title: 'Formulário/Textarea',
  component: Textarea,
  args: {
    label: 'Descrição',
    placeholder: 'Conta o plano: horário, o que levar, como chegar...',
  },
  render: (args) => ({
    components: { Textarea },
    setup: () => ({ args, valor: ref('') }),
    template: '<div style="max-width: 32rem"><Textarea v-bind="args" v-model="valor" /></div>',
  }),
}

export default meta
type Story = StoryObj<typeof Textarea>

export const Padrao: Story = { name: 'Padrão' }

export const ComAjuda: Story = {
  name: 'Com ajuda',
  args: { hint: 'Opcional.' },
}

export const ComContador: Story = {
  name: 'Com contador',
  args: { maxlength: 280 },
}

export const ComErro: Story = {
  name: 'Com erro',
  args: { maxlength: 280, error: 'A descrição passou do limite.' },
}

export const Desabilitado: Story = { args: { disabled: true } }
