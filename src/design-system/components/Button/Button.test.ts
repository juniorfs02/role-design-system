import { render, screen } from '@testing-library/vue'
import userEvent from '@testing-library/user-event'
import { Plus } from '@lucide/vue'
import Button from './Button.vue'

describe('Button', () => {
  it('mostra o texto e dispara o clique', async () => {
    const { emitted } = render(Button, { slots: { default: 'Salvar' } })

    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }))

    expect(emitted('click')).toHaveLength(1)
  })

  it('é type="button" por padrão para não enviar formulários sem querer', () => {
    render(Button, { slots: { default: 'Salvar' } })
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
  })

  it('não dispara o clique quando desabilitado', async () => {
    const { emitted } = render(Button, {
      props: { disabled: true },
      slots: { default: 'Salvar' },
    })

    await userEvent.click(screen.getByRole('button'))

    expect(screen.getByRole('button')).toBeDisabled()
    expect(emitted('click')).toBeUndefined()
  })

  it('fica ocupado e desabilitado enquanto carrega', () => {
    render(Button, { props: { loading: true }, slots: { default: 'Salvar' } })

    const botao = screen.getByRole('button', { name: 'Salvar' })
    expect(botao).toBeDisabled()
    expect(botao).toHaveAttribute('aria-busy', 'true')
  })

  it('botão só com ícone usa o aria-label como nome', () => {
    render(Button, { props: { icon: Plus }, attrs: { 'aria-label': 'Adicionar item' } })
    expect(screen.getByRole('button', { name: 'Adicionar item' })).toBeInTheDocument()
  })
})

describe('Button como link', () => {
  it('renderiza outro elemento com o visual de botão', () => {
    render(Button, {
      props: { as: 'a' },
      attrs: { href: '/novo' },
      slots: { default: 'Criar rolê' },
    })

    const link = screen.getByRole('link', { name: 'Criar rolê' })
    expect(link).toHaveAttribute('href', '/novo')
    expect(link).not.toHaveAttribute('type')
  })
})
