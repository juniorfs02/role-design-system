import { render, screen } from '@testing-library/vue'
import userEvent from '@testing-library/user-event'
import Switch from './Switch.vue'

describe('Switch', () => {
  it('tem o papel de switch e liga com o clique', async () => {
    const { emitted } = render(Switch, { props: { label: 'Tema escuro' } })
    const chave = screen.getByRole('switch', { name: 'Tema escuro' })

    await userEvent.click(chave)

    expect(chave).toBeChecked()
    expect(emitted('update:modelValue')?.at(-1)).toEqual([true])
  })

  it('liga com a barra de espaço', async () => {
    render(Switch, { props: { label: 'Tema escuro' } })

    await userEvent.tab()
    await userEvent.keyboard(' ')

    expect(screen.getByRole('switch')).toBeChecked()
  })

  it('começa ligado quando o v-model é true', () => {
    render(Switch, { props: { label: 'Tema escuro', modelValue: true } })
    expect(screen.getByRole('switch')).toBeChecked()
  })

  it('não muda quando desabilitado', async () => {
    render(Switch, { props: { label: 'Tema escuro', disabled: true } })

    await userEvent.click(screen.getByRole('switch'))

    expect(screen.getByRole('switch')).not.toBeChecked()
  })
})
