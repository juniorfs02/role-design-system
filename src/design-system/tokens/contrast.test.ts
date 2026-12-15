// Confere o contraste mínimo da WCAG AA nas combinações de cor usadas no app.
// Texto normal: 4.5:1. Bordas, foco e elementos de interface: 3:1.
// Se mudar alguma cor em colors.css ou themes.css, atualize aqui também.

function luminancia(hex: string) {
  const canais = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * canais[0] + 0.7152 * canais[1] + 0.0722 * canais[2]
}

function contraste(cor1: string, cor2: string) {
  const l1 = luminancia(cor1)
  const l2 = luminancia(cor2)
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
}

const TEXTO = 4.5
const INTERFACE = 3

// [descrição, cor da frente, cor do fundo, mínimo]
const temaClaro: [string, string, string, number][] = [
  ['texto no fundo', '#0f0f0f', '#f3f3f1', TEXTO],
  ['texto secundário no fundo', '#545451', '#f3f3f1', TEXTO],
  ['texto secundário na superfície muted', '#545451', '#e8e8e5', TEXTO],
  ['link no fundo', '#b81050', '#f3f3f1', TEXTO],
  ['link na superfície muted', '#b81050', '#e8e8e5', TEXTO],
  ['texto no botão primário', '#0f0f0f', '#ffd400', TEXTO],
  ['texto no botão primário (hover)', '#0f0f0f', '#f0c000', TEXTO],
  ['texto no botão primário (ativo)', '#0f0f0f', '#c99c00', TEXTO],
  ['texto no rosa de destaque', '#0f0f0f', '#ff3d7f', TEXTO],
  ['texto no botão de perigo', '#ffffff', '#b3250a', TEXTO],
  ['erro no fundo', '#b3250a', '#e8e8e5', TEXTO],
  ['sucesso no fundo', '#136b34', '#e8e8e5', TEXTO],
  ['alerta no fundo', '#924900', '#e8e8e5', TEXTO],
  ['info no fundo', '#1f5bd1', '#e8e8e5', TEXTO],
  ['badge primária', '#6b5200', '#fff6bf', TEXTO],
  ['badge destaque', '#8c0d3c', '#ffe0ec', TEXTO],
  ['badge sucesso', '#0e5228', '#d9f5e0', TEXTO],
  ['badge alerta', '#6e3700', '#ffe9d1', TEXTO],
  ['badge erro', '#861b06', '#ffe1d9', TEXTO],
  ['badge info', '#143d8f', '#dde9ff', TEXTO],
  ['anel de foco no fundo', '#1f5bd1', '#e8e8e5', INTERFACE],
]

const temaEscuro: [string, string, string, number][] = [
  ['texto no fundo', '#f3f3f1', '#0f0f0f', TEXTO],
  ['texto secundário no fundo', '#b4b4b0', '#0f0f0f', TEXTO],
  ['texto secundário na superfície muted', '#b4b4b0', '#262625', TEXTO],
  ['link na superfície muted', '#ff8fb6', '#262625', TEXTO],
  ['texto no botão primário', '#0f0f0f', '#ffd400', TEXTO],
  ['texto no botão primário (hover)', '#0f0f0f', '#ffe03d', TEXTO],
  ['texto no botão de perigo', '#0f0f0f', '#ff9a80', TEXTO],
  ['erro na superfície muted', '#ff9a80', '#262625', TEXTO],
  ['sucesso na superfície muted', '#6fd68e', '#262625', TEXTO],
  ['alerta na superfície muted', '#ffb366', '#262625', TEXTO],
  ['info na superfície muted', '#8db4ff', '#262625', TEXTO],
  ['badge primária', '#ffeb70', '#2e2400', TEXTO],
  ['badge destaque', '#ff8fb6', '#3d0619', TEXTO],
  ['badge sucesso', '#6fd68e', '#072914', TEXTO],
  ['badge alerta', '#ffb366', '#331900', TEXTO],
  ['badge erro', '#ff9a80', '#3f0c02', TEXTO],
  ['badge info', '#8db4ff', '#091c42', TEXTO],
  ['borda forte na superfície', '#f3f3f1', '#181817', INTERFACE],
  ['anel de foco na superfície muted', '#8db4ff', '#262625', INTERFACE],
]

describe.each([
  ['claro', temaClaro],
  ['escuro', temaEscuro],
])('contraste no tema %s', (_tema, pares) => {
  it.each(pares)('%s', (_descricao, frente, fundo, minimo) => {
    expect(contraste(frente, fundo)).toBeGreaterThanOrEqual(minimo)
  })
})
