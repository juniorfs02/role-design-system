import { render, screen } from '@testing-library/vue'
import userEvent from '@testing-library/user-event'
import { ref } from 'vue'
import Tabs from './Tabs.vue'

const abas = [
  { id: 'detalhes', label: 'Detalhes' },
  { id: 'votacao', label: 'Votação' },
  { id: 'itens', label: 'Quem leva o quê' },
]

function renderizarAbas(inicial = 'detalhes') {
  return render({
    components: { Tabs },
    setup: () => ({ abas, ativa: ref(inicial) }),
    template: `
      <Tabs v-model="ativa" :tabs="abas" label="Seções do rolê">
        <template #detalhes>Conteúdo dos detalhes</template>
        <template #votacao>Conteúdo da votação</template>
        <template #itens>Conteúdo dos itens</template>
      </Tabs>
    `,
  })
}

describe('Tabs', () => {
  it('monta a estrutura de tablist, tab e tabpanel', () => {
    renderizarAbas()

    expect(screen.getByRole('tablist', { name: 'Seções do rolê' })).toBeInTheDocument()
    expect(screen.getAllByRole('tab')).toHaveLength(3)
    expect(screen.getByRole('tab', { name: 'Detalhes' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel', { name: 'Detalhes' })).toHaveTextContent(
      'Conteúdo dos detalhes',
    )
  })

  it('só a aba ativa fica na ordem do Tab', () => {
    renderizarAbas()

    const [detalhes, votacao] = screen.getAllByRole('tab')
    expect(detalhes).toHaveAttribute('tabindex', '0')
    expect(votacao).toHaveAttribute('tabindex', '-1')
  })

  it('troca de aba com o clique', async () => {
    renderizarAbas()

    await userEvent.click(screen.getByRole('tab', { name: 'Votação' }))

    expect(screen.getByRole('tab', { name: 'Votação' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByText('Conteúdo da votação')).toBeVisible()
    expect(screen.getByText('Conteúdo dos detalhes')).not.toBeVisible()
  })

  it('navega com as setas e dá a volta no final', async () => {
    renderizarAbas()

    await userEvent.click(screen.getByRole('tab', { name: 'Detalhes' }))
    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Votação' })).toHaveFocus()

    await userEvent.keyboard('{ArrowRight}{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Detalhes' })).toHaveFocus()

    await userEvent.keyboard('{ArrowLeft}')
    expect(screen.getByRole('tab', { name: 'Quem leva o quê' })).toHaveFocus()
    expect(screen.getByRole('tab', { name: 'Quem leva o quê' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
  })

  it('Home vai para a primeira aba e End para a última', async () => {
    renderizarAbas('votacao')

    await userEvent.click(screen.getByRole('tab', { name: 'Votação' }))
    await userEvent.keyboard('{End}')
    expect(screen.getByRole('tab', { name: 'Quem leva o quê' })).toHaveFocus()

    await userEvent.keyboard('{Home}')
    expect(screen.getByRole('tab', { name: 'Detalhes' })).toHaveFocus()
  })
})
