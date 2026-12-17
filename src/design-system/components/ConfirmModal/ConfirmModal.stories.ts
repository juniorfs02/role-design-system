import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import { Trash } from '@lucide/vue'
import ConfirmModal from './ConfirmModal.vue'
import Button from '../Button/Button.vue'

const meta: Meta<typeof ConfirmModal> = {
  title: 'Sobreposição/ConfirmModal',
  component: ConfirmModal,
  args: {
    title: 'Excluir rolê?',
    message: 'O Churrasco do Jão vai sumir para todo mundo. Não dá para desfazer.',
    confirmLabel: 'Excluir',
    danger: true,
  },
  render: (args) => ({
    components: { ConfirmModal, Button },
    setup() {
      const aberto = ref(false)
      const excluindo = ref(false)
      function confirmar() {
        excluindo.value = true
        setTimeout(() => {
          excluindo.value = false
          aberto.value = false
        }, 1000)
      }
      return { args, aberto, excluindo, confirmar, Trash }
    },
    template: `
      <Button variant="danger" :icon="Trash" @click="aberto = true">Excluir rolê</Button>
      <ConfirmModal v-bind="args" v-model:open="aberto" :loading="excluindo" @confirm="confirmar" />
    `,
  }),
}

export default meta
type Story = StoryObj<typeof ConfirmModal>

export const Perigo: Story = {}

export const Neutro: Story = {
  args: {
    title: 'Encerrar votação?',
    message: 'A data mais votada vira a data oficial do rolê.',
    confirmLabel: 'Encerrar',
    danger: false,
  },
}
