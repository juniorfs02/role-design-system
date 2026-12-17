import { render, screen } from '@testing-library/vue'
import Card from './Card.vue'

describe('Card', () => {
  it('renderiza cabeçalho, conteúdo e rodapé', () => {
    render(Card, {
      slots: {
        header: '<h3>Churrasco do Jão</h3>',
        default: '<p>Sábado, 14h</p>',
        footer: '<p>8 pessoas</p>',
      },
    })

    expect(screen.getByRole('heading', { name: 'Churrasco do Jão' })).toBeInTheDocument()
    expect(screen.getByText('Sábado, 14h')).toBeInTheDocument()
    expect(screen.getByText('8 pessoas')).toBeInTheDocument()
  })

  it('não renderiza header e footer vazios', () => {
    const { container } = render(Card, { slots: { default: 'Conteúdo' } })

    expect(container.querySelector('header')).toBeNull()
    expect(container.querySelector('footer')).toBeNull()
  })

  it('pode ser renderizado como article', () => {
    render(Card, { props: { as: 'article' }, slots: { default: 'Conteúdo' } })
    expect(screen.getByRole('article')).toBeInTheDocument()
  })
})
