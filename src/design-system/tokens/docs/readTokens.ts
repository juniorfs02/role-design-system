export interface Token {
  name: string
  value: string
}

function collectFromRules(rules: CSSRuleList, prefix: string, found: Map<string, string>) {
  for (const rule of Array.from(rules)) {
    if (rule instanceof CSSStyleRule && rule.selectorText === ':root') {
      for (const property of Array.from(rule.style)) {
        if (property.startsWith(prefix) && !found.has(property)) {
          found.set(property, rule.style.getPropertyValue(property).trim())
        }
      }
    }
  }
}

/**
 * Lê as CSS variables declaradas em :root nas folhas de estilo carregadas.
 * Assim a documentação nunca fica desatualizada em relação aos tokens.
 */
export function readTokens(prefix: string): Token[] {
  const found = new Map<string, string>()
  for (const sheet of Array.from(document.styleSheets)) {
    try {
      collectFromRules(sheet.cssRules, prefix, found)
    } catch {
      // Folhas de outra origem não podem ser lidas; não têm tokens nossos.
    }
  }
  return [...found].map(([name, value]) => ({ name, value }))
}

/**
 * Converte "rgb(r g b)" ou "rgb(r, g, b)" no hexadecimal equivalente.
 * Cores com transparência voltam como vieram, para não esconder o alfa.
 */
export function rgbToHex(rgb: string): string {
  const channels = rgb.match(/\d+(\.\d+)?/g)?.map(Number) ?? []
  if (channels.length !== 3) return rgb
  return `#${channels.map((c) => Math.round(c).toString(16).padStart(2, '0')).join('')}`
}
