import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import Tabs from './Tabs.vue'

const abas = [
  { id: 'detalhes', label: 'Detalhes' },
  { id: 'votacao', label: 'Votação' },
  { id: 'itens', label: 'Quem leva o quê' },
]

const meta: Meta<typeof Tabs> = {
  title: 'Exibição/Tabs',
  component: Tabs,
  parameters: {
    docs: {
      description: {
        component:
          'Use Tab para entrar na lista de abas, as setas para trocar de aba e Home/End para ir à primeira ou à última.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof Tabs>

export const Padrao: Story = {
  name: 'Padrão',
  render: () => ({
    components: { Tabs },
    setup: () => ({ abas, ativa: ref('detalhes') }),
    template: `
      <Tabs v-model="ativa" :tabs="abas" label="Seções do rolê">
        <template #detalhes><p>Sábado, a partir das 14h, na casa do Jão.</p></template>
        <template #votacao><p>3 opções de data, 5 votos até agora.</p></template>
        <template #itens><p>Carvão, gelo, farofa e vinagrete.</p></template>
      </Tabs>
    `,
  }),
}

export const ComecandoEmOutraAba: Story = {
  name: 'Começando em outra aba',
  render: () => ({
    components: { Tabs },
    setup: () => ({ abas, ativa: ref('votacao') }),
    template: `
      <Tabs v-model="ativa" :tabs="abas" label="Seções do rolê">
        <template #detalhes><p>Sábado, a partir das 14h, na casa do Jão.</p></template>
        <template #votacao><p>3 opções de data, 5 votos até agora.</p></template>
        <template #itens><p>Carvão, gelo, farofa e vinagrete.</p></template>
      </Tabs>
    `,
  }),
}
