import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ToastRegion from './ToastRegion.vue'
import Button from '../Button/Button.vue'
import { useToast } from './useToast'

const meta: Meta<typeof ToastRegion> = {
  title: 'Sobreposição/Toast',
  component: ToastRegion,
  parameters: {
    docs: {
      description: {
        component:
          'Coloque um <ToastRegion /> uma vez no App e chame useToast() de qualquer lugar: toast.sucesso(), toast.erro() ou toast.info(). Aparecem no máximo 3 por vez; o resto espera na fila.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof ToastRegion>

export const Playground: Story = {
  render: () => ({
    components: { ToastRegion, Button },
    setup() {
      const toast = useToast()
      toast.limpar()
      return { toast }
    },
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: var(--space-3)">
        <Button @click="toast.sucesso('Voto registrado!')">Sucesso</Button>
        <Button variant="secondary" @click="toast.info('Link do convite copiado.')">Info</Button>
        <Button variant="danger" @click="toast.erro('Não deu para salvar. Tenta de novo.')">Erro</Button>
      </div>
      <ToastRegion />
    `,
  }),
}

export const TodosOsTipos: Story = {
  name: 'Todos os tipos',
  render: () => ({
    components: { ToastRegion },
    setup() {
      const toast = useToast()
      toast.limpar()
      // duração alta só para a story ficar parada na tela
      toast.mostrar('Você assumiu o carvão.', 'success', 600000)
      toast.mostrar('A votação fecha amanhã.', 'info', 600000)
      toast.mostrar('Não deu para salvar. Tenta de novo.', 'error', 600000)
      return {}
    },
    template: '<ToastRegion />',
  }),
}
