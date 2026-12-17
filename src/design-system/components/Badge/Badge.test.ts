import { render, screen } from '@testing-library/vue'
import { Check } from '@lucide/vue'
import Badge from './Badge.vue'

describe('Badge', () => {
  it('mostra o texto', () => {
    render(Badge, { slots: { default: 'Confirmado' } })
    expect(screen.getByText('Confirmado')).toBeInTheDocument()
  })

  it('usa a classe da variante', () => {
    render(Badge, { props: { variant: 'success' }, slots: { default: 'Confirmado' } })
    expect(screen.getByText('Confirmado')).toHaveClass('badge--success')
  })

  it('esconde o ícone dos leitores de tela', () => {
    const { container } = render(Badge, { props: { icon: Check }, slots: { default: 'Ok' } })
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })
})
