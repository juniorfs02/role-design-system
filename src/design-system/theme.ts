export type Tema = 'light' | 'dark'

const CHAVE_TEMA = 'role:tema'

export function aplicarTema(tema: Tema) {
  document.documentElement.dataset.theme = tema
}

export function salvarTema(tema: Tema) {
  localStorage.setItem(CHAVE_TEMA, tema)
  aplicarTema(tema)
}

// Usa o tema salvo; se não tiver, segue o tema do sistema
export function iniciarTema() {
  const salvo = localStorage.getItem(CHAVE_TEMA)
  if (salvo === 'light' || salvo === 'dark') {
    aplicarTema(salvo)
    return
  }

  const prefereEscuro = window.matchMedia('(prefers-color-scheme: dark)').matches
  aplicarTema(prefereEscuro ? 'dark' : 'light')
}

export function temaAtual(): Tema {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}
