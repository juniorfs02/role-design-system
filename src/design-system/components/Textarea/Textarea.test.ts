import { render, screen } from '@testing-library/vue'
import userEvent from '@testing-library/user-event'
import Textarea from './Textarea.vue'

describe('Textarea', () => {
  it('liga o label e atualiza o contador ao digitar', async () => {
    render(Textarea, { props: { label: 'Descrição', maxlength: 200 } })

    const campo = screen.getByLabelText('Descrição')
    await userEvent.type(campo, 'Leva cadeira')

    expect(screen.getByText('12/200')).toBeInTheDocument()
  })

  it('marca o erro no campo', () => {
    render(Textarea, { props: { label: 'Descrição', error: 'Texto muito longo' } })

    const campo = screen.getByLabelText('Descrição')
    expect(campo).toHaveAttribute('aria-invalid', 'true')
    expect(campo).toHaveAccessibleDescription('Texto muito longo')
  })
})
