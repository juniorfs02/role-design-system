import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Tag from './Tag.vue'

const meta: Meta<typeof Tag> = {
  title: 'Exibição/Tag',
  component: Tag,
  args: { label: 'Carvão' },
}

export default meta
type Story = StoryObj<typeof Tag>

export const Padrao: Story = { name: 'Padrão' }

export const Removivel: Story = { name: 'Removível', args: { removable: true } }

export const Desabilitada: Story = { args: { removable: true, disabled: true } }

export const ListaDeParticipantes: Story = {
  name: 'Lista de participantes',
  render: () => ({
    components: { Tag },
    setup() {
      const nomes = ref(['Ana', 'Jão', 'Bia', 'Rafa', 'Duda'])
      const remover = (nome: string) => {
        nomes.value = nomes.value.filter((n) => n !== nome)
      }
      return { nomes, remover }
    },
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: var(--space-2)">
        <Tag v-for="nome in nomes" :key="nome" :label="nome" removable @remove="remover(nome)" />
      </div>
    `,
  }),
}
