import { render, screen } from '@testing-library/vue'
import userEvent from '@testing-library/user-event'
import { ref } from 'vue'
import Modal from './Modal.vue'

function renderizarModal() {
  return render({
    components: { Modal },
    setup: () => ({ aberto: ref(false) }),
    template: `
      <button type="button" @click="aberto = true">Convidar</button>
      <Modal v-model:open="aberto" title="Convidar amigos" description="Mande o link para a galera.">
        <input aria-label="Nome" />
        <template #footer><button type="button" @click="aberto = false">Pronto</button></template>
      </Modal>
    `,
  })
}

async function abrirModal() {
  await userEvent.click(screen.getByRole('button', { name: 'Convidar' }))
  return screen.getByRole('dialog', { name: 'Convidar amigos' })
}

describe('Modal', () => {
  afterEach(() => {
    document.body.style.overflow = ''
  })

  it('abre com título e descrição acessíveis', async () => {
    renderizarModal()

    const modal = await abrirModal()

    expect(modal).toHaveAttribute('open')
    expect(modal).toHaveAccessibleDescription('Mande o link para a galera.')
  })

  it('trava o scroll do fundo enquanto está aberto', async () => {
    renderizarModal()

    await abrirModal()
    expect(document.body.style.overflow).toBe('hidden')

    await userEvent.click(screen.getByRole('button', { name: 'Fechar' }))
    expect(document.body.style.overflow).toBe('')
  })

  it('fecha no botão de fechar e devolve o foco para quem abriu', async () => {
    renderizarModal()
    const gatilho = screen.getByRole('button', { name: 'Convidar' })

    const modal = await abrirModal()
    await userEvent.click(screen.getByRole('button', { name: 'Fechar' }))

    expect(modal).not.toHaveAttribute('open')
    expect(gatilho).toHaveFocus()
  })

  it('fecha com Esc', async () => {
    renderizarModal()

    const modal = await abrirModal()
    // No navegador o Esc dispara o evento "cancel" no <dialog>
    modal.dispatchEvent(new Event('cancel', { cancelable: true }))
    await vi.waitFor(() => expect(modal).not.toHaveAttribute('open'))
  })

  it('fecha no clique fora (no fundo)', async () => {
    renderizarModal()

    const modal = await abrirModal()
    await userEvent.click(modal)

    expect(modal).not.toHaveAttribute('open')
  })

  it('não fecha no clique dentro da caixa', async () => {
    renderizarModal()

    const modal = await abrirModal()
    await userEvent.click(screen.getByRole('textbox', { name: 'Nome' }))

    expect(modal).toHaveAttribute('open')
  })
})
