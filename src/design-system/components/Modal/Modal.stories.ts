import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import { Copy, UserPlus } from '@lucide/vue'
import Modal from './Modal.vue'
import Button from '../Button/Button.vue'
import Input from '../Input/Input.vue'

const meta: Meta<typeof Modal> = {
  title: 'Sobreposição/Modal',
  component: Modal,
  args: {
    title: 'Convidar amigos',
    description: 'Mande o link ou adicione os nomes de quem vai.',
    size: 'md',
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Feito com o <dialog> nativo. Prende o foco, fecha com Esc, no botão ou clicando fora, devolve o foco para quem abriu e trava o scroll do fundo.',
      },
    },
  },
  render: (args) => ({
    components: { Modal, Button, Input },
    setup: () => ({ args, aberto: ref(false), nome: ref(''), UserPlus, Copy }),
    template: `
      <Button :icon="UserPlus" @click="aberto = true">Convidar</Button>
      <Modal v-bind="args" v-model:open="aberto">
        <Input v-model="nome" label="Nome do amigo" placeholder="Ex.: Bia" />
        <template #footer>
          <Button variant="secondary" :icon="Copy">Copiar link</Button>
          <Button @click="aberto = false">Adicionar</Button>
        </template>
      </Modal>
    `,
  }),
}

export default meta
type Story = StoryObj<typeof Modal>

export const Padrao: Story = { name: 'Padrão' }

export const Pequeno: Story = {
  args: { size: 'sm', title: 'Link copiado', description: 'Agora é só colar no grupo.' },
  render: (args) => ({
    components: { Modal, Button },
    setup: () => ({ args, aberto: ref(false) }),
    template: `
      <Button variant="secondary" @click="aberto = true">Abrir</Button>
      <Modal v-bind="args" v-model:open="aberto">
        <template #footer><Button @click="aberto = false">Beleza</Button></template>
      </Modal>
    `,
  }),
}

export const ComTextoLongo: Story = {
  name: 'Com texto longo',
  render: (args) => ({
    components: { Modal, Button },
    setup: () => ({ args, aberto: ref(false) }),
    template: `
      <Button variant="secondary" @click="aberto = true">Ver regras</Button>
      <Modal v-bind="args" v-model:open="aberto" title="Como funciona a votação" description="">
        <div style="display: grid; gap: var(--space-3)">
          <p v-for="n in 12" :key="n">
            Cada pessoa vota em quantas datas quiser. A data com mais votos ganha, mas quem criou o rolê
            pode escolher outra se achar melhor.
          </p>
        </div>
        <template #footer><Button @click="aberto = false">Entendi</Button></template>
      </Modal>
    `,
  }),
}
