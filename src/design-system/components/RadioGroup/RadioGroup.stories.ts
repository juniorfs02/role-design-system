import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import RadioGroup from './RadioGroup.vue'

const meta: Meta<typeof RadioGroup> = {
  title: 'Formulário/RadioGroup',
  component: RadioGroup,
  args: {
    label: 'Você vai?',
    options: [
      { value: 'sim', label: 'Vou' },
      { value: 'talvez', label: 'Talvez' },
      { value: 'nao', label: 'Não vou' },
    ],
  },
  render: (args) => ({
    components: { RadioGroup },
    setup: () => ({ args, valor: ref('sim') }),
    template: '<RadioGroup v-bind="args" v-model="valor" />',
  }),
}

export default meta
type Story = StoryObj<typeof RadioGroup>

export const Padrao: Story = { name: 'Padrão' }

export const ComAjuda: Story = {
  name: 'Com ajuda',
  args: { hint: 'Dá para mudar até o dia do rolê.' },
}

export const ComErro: Story = {
  name: 'Com erro',
  args: { error: 'Escolha uma opção.' },
  render: (args) => ({
    components: { RadioGroup },
    setup: () => ({ args, valor: ref('') }),
    template: '<RadioGroup v-bind="args" v-model="valor" />',
  }),
}

export const OpcaoDesabilitada: Story = {
  name: 'Opção desabilitada',
  args: {
    options: [
      { value: 'sim', label: 'Vou' },
      { value: 'talvez', label: 'Talvez' },
      { value: 'nao', label: 'Não vou (votação encerrada)', disabled: true },
    ],
  },
}

export const Desabilitado: Story = { args: { disabled: true } }
