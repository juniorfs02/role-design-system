import { render, screen } from '@testing-library/vue'
import userEvent from '@testing-library/user-event'
import Tooltip from './Tooltip.vue'

function renderizarTooltip() {
  return render({
    components: { Tooltip },
    template: `
      <Tooltip text="Copia o link do convite" v-slot="{ describedby }">
        <button type="button" :aria-describedby="describedby">Copiar link</button>
      </Tooltip>
    `,
  })
}

describe('Tooltip', () => {
  it('começa escondido', () => {
    renderizarTooltip()
    expect(screen.getByRole('tooltip', { hidden: true })).not.toBeVisible()
  })

  it('aparece no hover e some quando o mouse sai', async () => {
    renderizarTooltip()
    const botao = screen.getByRole('button', { name: 'Copiar link' })

    await userEvent.hover(botao)
    expect(screen.getByRole('tooltip')).toBeVisible()

    await userEvent.unhover(botao)
    expect(screen.getByRole('tooltip', { hidden: true })).not.toBeVisible()
  })

  it('aparece no foco pelo teclado', async () => {
    renderizarTooltip()

    await userEvent.tab()

    expect(screen.getByRole('button')).toHaveFocus()
    expect(screen.getByRole('tooltip')).toBeVisible()
  })

  it('fecha com Esc', async () => {
    renderizarTooltip()

    await userEvent.tab()
    await userEvent.keyboard('{Escape}')

    expect(screen.getByRole('tooltip', { hidden: true })).not.toBeVisible()
  })

  it('o texto vira a descrição do gatilho', () => {
    renderizarTooltip()
    expect(screen.getByRole('button')).toHaveAccessibleDescription('Copia o link do convite')
  })
})
