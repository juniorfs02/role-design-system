import { render, screen } from '@testing-library/vue'
import userEvent from '@testing-library/user-event'
import Select from './Select.vue'

const tipos = [
  { value: 'churrasco', label: 'Churrasco' },
  { value: 'cinema', label: 'Cinema' },
  { value: 'viagem', label: 'Viagem' },
]

describe('Select', () => {
  it('liga o label e mostra as opções', () => {
    render(Select, { props: { label: 'Tipo de rolê', options: tipos } })

    expect(screen.getByLabelText('Tipo de rolê')).toBeInTheDocument()
    expect(screen.getAllByRole('option')).toHaveLength(3)
  })

  it('atualiza o v-model ao escolher uma opção', async () => {
    const { emitted } = render(Select, { props: { label: 'Tipo', options: tipos } })

    await userEvent.selectOptions(screen.getByLabelText('Tipo'), 'cinema')

    expect(emitted('update:modelValue')?.at(-1)).toEqual(['cinema'])
  })

  it('começa no placeholder quando não tem valor', () => {
    render(Select, { props: { label: 'Tipo', options: tipos, placeholder: 'Escolha' } })
    expect(screen.getByLabelText('Tipo')).toHaveDisplayValue('Escolha')
  })

  it('mostra o erro como descrição do campo', () => {
    render(Select, { props: { label: 'Tipo', options: tipos, error: 'Escolha um tipo' } })

    const campo = screen.getByLabelText('Tipo')
    expect(campo).toHaveAttribute('aria-invalid', 'true')
    expect(campo).toHaveAccessibleDescription('Escolha um tipo')
  })
})
