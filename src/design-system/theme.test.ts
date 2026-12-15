import { iniciarTema, salvarTema } from './theme'

function simularSistema(escuro: boolean) {
  window.matchMedia = vi.fn().mockReturnValue({ matches: escuro })
}

describe('tema', () => {
  beforeEach(() => {
    localStorage.clear()
    delete document.documentElement.dataset.theme
  })

  it('segue o tema do sistema quando não tem nada salvo', () => {
    simularSistema(true)
    iniciarTema()
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('usa o tema salvo mesmo se o sistema for diferente', () => {
    simularSistema(true)
    salvarTema('light')
    iniciarTema()
    expect(document.documentElement.dataset.theme).toBe('light')
  })
})
