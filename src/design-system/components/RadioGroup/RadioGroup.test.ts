import { render, screen } from '@testing-library/vue'
import userEvent from '@testing-library/user-event'
import RadioGroup from './RadioGroup.vue'

const opcoes = [
  { value: 'sim', label: 'Vou' },
  { value: 'talvez', label: 'Talvez' },
  { value: 'nao', label: 'Não vou', disabled: true },
]

describe('RadioGroup', () => {
  it('agrupa as opções com o label como nome do grupo', () => {
    render(RadioGroup, { props: { label: 'Você vai?', options: opcoes } })

    expect(screen.getByRole('group', { name: 'Você vai?' })).toBeInTheDocument()
    expect(screen.getAllByRole('radio')).toHaveLength(3)
  })

  it('seleciona uma opção e atualiza o v-model', async () => {
    const { emitted } = render(RadioGroup, { props: { label: 'Você vai?', options: opcoes } })

    await userEvent.click(screen.getByRole('radio', { name: 'Talvez' }))

    expect(screen.getByRole('radio', { name: 'Talvez' })).toBeChecked()
    expect(emitted('update:modelValue')?.at(-1)).toEqual(['talvez'])
  })

  it('todas as opções têm o mesmo name', () => {
    render(RadioGroup, { props: { label: 'Você vai?', options: opcoes } })

    const nomes = screen.getAllByRole('radio').map((radio) => radio.getAttribute('name'))
    expect(new Set(nomes).size).toBe(1)
  })

  it('respeita a opção desabilitada', () => {
    render(RadioGroup, { props: { label: 'Você vai?', options: opcoes } })
    expect(screen.getByRole('radio', { name: 'Não vou' })).toBeDisabled()
  })

  it('mostra o erro como descrição do grupo', () => {
    render(RadioGroup, { props: { label: 'Você vai?', options: opcoes, error: 'Responde aí' } })
    expect(screen.getByRole('group')).toHaveAccessibleDescription('Responde aí')
  })
})
