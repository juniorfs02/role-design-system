import type { Meta, StoryObj } from '@storybook/vue3-vite'
import Card from './Card.vue'
import Badge from '../Badge/Badge.vue'
import Button from '../Button/Button.vue'

const meta: Meta<typeof Card> = {
  title: 'Exibição/Card',
  component: Card,
  args: { as: 'article', interactive: false },
  argTypes: {
    as: { control: 'select', options: ['div', 'article', 'section', 'li'] },
  },
}

export default meta
type Story = StoryObj<typeof Card>

export const Simples: Story = {
  render: (args) => ({
    components: { Card },
    setup: () => ({ args }),
    template: `
      <Card v-bind="args" style="max-width: 22rem">
        <p>Um card só com conteúdo. Serve de base para os outros.</p>
      </Card>
    `,
  }),
}

export const ComCabecalhoERodape: Story = {
  name: 'Com cabeçalho e rodapé',
  render: (args) => ({
    components: { Card, Badge, Button },
    setup: () => ({ args }),
    template: `
      <Card v-bind="args" style="max-width: 22rem">
        <template #header>
          <h3 style="font-size: var(--font-size-xl)">Churrasco do Jão</h3>
        </template>
        <p>Cada um leva uma coisa. A carne é por conta do Jão.</p>
        <template #footer>
          <div style="display: flex; justify-content: space-between; align-items: center">
            <Badge variant="primary">Em votação</Badge>
            <Button size="sm" variant="secondary">Votar</Button>
          </div>
        </template>
      </Card>
    `,
  }),
}

export const Clicavel: Story = {
  name: 'Clicável',
  args: { interactive: true },
  render: (args) => ({
    components: { Card, Badge },
    setup: () => ({ args }),
    template: `
      <Card v-bind="args" style="max-width: 22rem">
        <template #header>
          <h3 style="font-size: var(--font-size-xl)">
            <a href="#" class="card__link">Cinema no domingo</a>
          </h3>
        </template>
        <p>O card inteiro é clicável, mas só o título é o link.</p>
        <template #footer>
          <Badge variant="success">Data definida</Badge>
        </template>
      </Card>
    `,
  }),
}
