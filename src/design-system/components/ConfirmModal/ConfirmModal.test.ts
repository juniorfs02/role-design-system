import { render, screen } from '@testing-library/vue'
import userEvent from '@testing-library/user-event'
import ConfirmModal from './ConfirmModal.vue'

const props = {
  open: true,
  title: 'Excluir rolê?',
  message: 'O Churrasco do Jão vai sumir para todo mundo.',
  confirmLabel: 'Excluir',
  danger: true,
}

describe('ConfirmModal', () => {
  afterEach(() => {
    document.body.style.overflow = ''
  })

  it('mostra a pergunta e a mensagem', () => {
    render(ConfirmModal, { props })

    const modal = screen.getByRole('dialog', { name: 'Excluir rolê?' })
    expect(modal).toHaveAccessibleDescription('O Churrasco do Jão vai sumir para todo mundo.')
  })

  it('emite confirm ao confirmar', async () => {
    const { emitted } = render(ConfirmModal, { props })

    await userEvent.click(screen.getByRole('button', { name: 'Excluir' }))

    expect(emitted('confirm')).toHaveLength(1)
  })

  it('cancelar fecha sem confirmar', async () => {
    const { emitted } = render(ConfirmModal, { props })

    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))

    expect(emitted('update:open')?.at(-1)).toEqual([false])
    expect(emitted('confirm')).toBeUndefined()
  })
})
