import { render, screen } from '@testing-library/vue'
import userEvent from '@testing-library/user-event'
import Tag from './Tag.vue'

describe('Tag', () => {
  it('mostra o texto sem botão por padrão', () => {
    render(Tag, { props: { label: 'Ana' } })

    expect(screen.getByText('Ana')).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('o botão de remover diz o que vai remover', async () => {
    const { emitted } = render(Tag, { props: { label: 'Ana', removable: true } })

    await userEvent.click(screen.getByRole('button', { name: 'Remover Ana' }))

    expect(emitted('remove')).toHaveLength(1)
  })

  it('não remove quando desabilitada', async () => {
    const { emitted } = render(Tag, { props: { label: 'Ana', removable: true, disabled: true } })

    await userEvent.click(screen.getByRole('button', { name: 'Remover Ana' }))

    expect(emitted('remove')).toBeUndefined()
  })
})
