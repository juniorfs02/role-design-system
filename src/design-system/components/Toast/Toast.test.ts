import { render, screen, within } from '@testing-library/vue'
import userEvent from '@testing-library/user-event'
import { nextTick } from 'vue'
import ToastRegion from './ToastRegion.vue'
import { useToast } from './useToast'

const toast = useToast()

describe('Toast', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    toast.limpar()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  const usuario = () => userEvent.setup({ advanceTimers: vi.advanceTimersByTime })

  it('mostra sucesso e info na região polite', async () => {
    render(ToastRegion)

    toast.sucesso('Voto registrado!')
    await nextTick()

    expect(within(screen.getByRole('status')).getByText('Voto registrado!')).toBeInTheDocument()
  })

  it('mostra erros na região assertive', async () => {
    render(ToastRegion)

    toast.erro('Não deu para salvar.')
    await nextTick()

    expect(within(screen.getByRole('alert')).getByText('Não deu para salvar.')).toBeInTheDocument()
  })

  it('some sozinho depois do tempo', async () => {
    render(ToastRegion)

    toast.sucesso('Item assumido')
    await nextTick()
    expect(screen.getByText('Item assumido')).toBeInTheDocument()

    vi.advanceTimersByTime(4000)
    await nextTick()
    expect(screen.queryByText('Item assumido')).not.toBeInTheDocument()
  })

  it('fecha no botão', async () => {
    render(ToastRegion)

    toast.info('Link copiado')
    await nextTick()
    await usuario().click(screen.getByRole('button', { name: 'Fechar notificação' }))

    expect(screen.queryByText('Link copiado')).not.toBeInTheDocument()
  })

  it('não some enquanto o mouse está em cima', async () => {
    render(ToastRegion)
    const user = usuario()

    toast.sucesso('Salvo')
    await nextTick()
    await user.hover(screen.getByText('Salvo'))
    vi.advanceTimersByTime(10000)
    await nextTick()

    expect(screen.getByText('Salvo')).toBeInTheDocument()
  })

  it('mostra no máximo 3 e o resto espera na fila', async () => {
    render(ToastRegion)

    toast.info('Um')
    toast.info('Dois')
    toast.info('Três')
    const quarto = toast.info('Quatro')
    await nextTick()

    expect(screen.queryByText('Quatro')).not.toBeInTheDocument()

    await usuario().click(screen.getAllByRole('button', { name: 'Fechar notificação' })[0])
    expect(screen.getByText('Quatro')).toBeInTheDocument()

    toast.fechar(quarto)
  })
})
