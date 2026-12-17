import { render, screen } from '@testing-library/vue'
import userEvent from '@testing-library/user-event'
import Checkbox from './Checkbox.vue'

describe('Checkbox', () => {
  it('marca e desmarca com o clique', async () => {
    const { emitted } = render(Checkbox, { props: { label: 'Vou levar carro' } })
    const caixa = screen.getByRole('checkbox', { name: 'Vou levar carro' })

    await userEvent.click(caixa)
    expect(caixa).toBeChecked()

    await userEvent.click(caixa)
    expect(caixa).not.toBeChecked()
    expect(emitted('update:modelValue')).toEqual([[true], [false]])
  })

  it('marca com a barra de espaço', async () => {
    render(Checkbox, { props: { label: 'Vou levar carro' } })

    await userEvent.tab()
    await userEvent.keyboard(' ')

    expect(screen.getByRole('checkbox')).toBeChecked()
  })

  it('não muda quando desabilitado', async () => {
    render(Checkbox, { props: { label: 'Vou levar carro', disabled: true } })

    await userEvent.click(screen.getByRole('checkbox'))

    expect(screen.getByRole('checkbox')).not.toBeChecked()
  })

  it('usa o texto de ajuda como descrição', () => {
    render(Checkbox, { props: { label: 'Vou levar carro', hint: 'Cabem 4 pessoas' } })
    expect(screen.getByRole('checkbox')).toHaveAccessibleDescription('Cabem 4 pessoas')
  })
})
