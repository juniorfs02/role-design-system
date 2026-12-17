import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { Copy, Info } from '@lucide/vue'
import Tooltip from './Tooltip.vue'
import Button from '../Button/Button.vue'

const meta: Meta<typeof Tooltip> = {
  title: 'Exibição/Tooltip',
  component: Tooltip,
  args: { text: 'Copia o link do convite', placement: 'top' },
  argTypes: {
    placement: { control: 'inline-radio', options: ['top', 'bottom'] },
  },
  render: (args) => ({
    components: { Tooltip, Button },
    setup: () => ({ args, Copy }),
    template: `
      <div style="padding: var(--space-16) var(--space-8)">
        <Tooltip v-bind="args" v-slot="{ describedby }">
          <Button variant="secondary" :icon="Copy" :aria-describedby="describedby">Copiar link</Button>
        </Tooltip>
      </div>
    `,
  }),
}

export default meta
type Story = StoryObj<typeof Tooltip>

export const EmCima: Story = { name: 'Em cima' }

export const EmBaixo: Story = { name: 'Em baixo', args: { placement: 'bottom' } }

export const EmBotaoSoIcone: Story = {
  name: 'Em botão só ícone',
  render: () => ({
    components: { Tooltip, Button },
    setup: () => ({ Info }),
    template: `
      <div style="padding: var(--space-16) var(--space-8)">
        <Tooltip text="Quem criou o rolê pode encerrar a votação" v-slot="{ describedby }">
          <Button variant="ghost" :icon="Info" aria-label="Sobre a votação" :aria-describedby="describedby" />
        </Tooltip>
      </div>
    `,
  }),
}
