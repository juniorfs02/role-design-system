import { render, screen } from '@testing-library/vue'
import userEvent from '@testing-library/user-event'
import Input from './Input.vue'

describe('Input', () => {
  it('liga o label ao campo', () => {
    render(Input, { props: { label: 'Título do rolê' } })
    expect(screen.getByLabelText('Título do rolê')).toBeInTheDocument()
  })

  it('atualiza o v-model enquanto digita', async () => {
    const { emitted } = render(Input, { props: { label: 'Título' } })

    await userEvent.type(screen.getByLabelText('Título'), 'Praia')

    expect(emitted('update:modelValue')?.at(-1)).toEqual(['Praia'])
  })

  it('descreve o campo com a ajuda e o erro', () => {
    render(Input, {
      props: { label: 'Título', hint: 'Algo curto', error: 'Preencha o título' },
    })

    const campo = screen.getByLabelText('Título')
    expect(campo).toHaveAccessibleDescription('Algo curto Preencha o título')
    expect(campo).toHaveAttribute('aria-invalid', 'true')
  })

  it('sem ajuda nem erro não tem aria-describedby', () => {
    render(Input, { props: { label: 'Título' } })
    expect(screen.getByLabelText('Título')).not.toHaveAttribute('aria-describedby')
  })

  it('mostra o contador de caracteres', async () => {
    render(Input, { props: { label: 'Título', maxlength: 40, modelValue: 'Churras' } })

    expect(screen.getByText('7/40')).toBeInTheDocument()
    expect(screen.getByLabelText('Título')).toHaveAccessibleDescription('7/40')
  })

  it('repassa atributos extras para o input', () => {
    render(Input, { props: { label: 'E-mail', type: 'email' }, attrs: { autocomplete: 'email' } })
    expect(screen.getByLabelText('E-mail')).toHaveAttribute('autocomplete', 'email')
  })
})
