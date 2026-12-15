import { readFileSync } from 'node:fs'
import { contrastRatio, WCAG_AA } from './contrast'

const read = (file: string) => readFileSync(new URL(file, import.meta.url), 'utf8')

/** --palette-x: #hex; */
const palette = new Map(
  [...read('./palette.css').matchAll(/(--palette-[\w-]+):\s*(#[0-9a-f]{3,6})/gi)].map((m) => [
    m[1]!,
    m[2]!,
  ]),
)

/** --color-x: light-dark(var(--palette-a), var(--palette-b)); */
const semantic = new Map(
  [
    ...read('./semantic.css').matchAll(
      /(--color-[\w-]+):\s*light-dark\(var\((--palette-[\w-]+)\),\s*var\((--palette-[\w-]+)\)\)/g,
    ),
  ].map((m) => [m[1]!, { light: m[2]!, dark: m[3]! }]),
)

function resolve(token: string, theme: 'light' | 'dark'): string {
  const entry = semantic.get(token)
  if (!entry) throw new Error(`Token semântico não encontrado: ${token}`)
  const hex = palette.get(entry[theme])
  if (!hex) throw new Error(`Cor da paleta não encontrada: ${entry[theme]}`)
  return hex
}

const surfaces = [
  '--color-bg',
  '--color-surface',
  '--color-surface-muted',
  '--color-surface-raised',
]

/** [texto, fundo, contraste mínimo] */
const pairs: Array<[string, string, number]> = [
  ...surfaces.flatMap((bg): Array<[string, string, number]> => [
    ['--color-text', bg, WCAG_AA.text],
    ['--color-text-muted', bg, WCAG_AA.text],
    ['--color-primary', bg, WCAG_AA.text],
    ['--color-danger', bg, WCAG_AA.text],
    ['--color-success', bg, WCAG_AA.text],
    ['--color-warning', bg, WCAG_AA.text],
    ['--color-info', bg, WCAG_AA.text],
    ['--color-border-strong', bg, WCAG_AA.nonText],
    ['--color-focus-ring', bg, WCAG_AA.nonText],
  ]),
  ['--color-on-primary', '--color-primary', WCAG_AA.text],
  ['--color-on-primary', '--color-primary-hover', WCAG_AA.text],
  ['--color-on-primary', '--color-primary-active', WCAG_AA.text],
  ['--color-on-danger', '--color-danger', WCAG_AA.text],
  ['--color-on-danger', '--color-danger-hover', WCAG_AA.text],
  ['--color-on-primary-subtle', '--color-primary-subtle', WCAG_AA.text],
  ['--color-on-success-subtle', '--color-success-subtle', WCAG_AA.text],
  ['--color-on-warning-subtle', '--color-warning-subtle', WCAG_AA.text],
  ['--color-on-danger-subtle', '--color-danger-subtle', WCAG_AA.text],
  ['--color-on-info-subtle', '--color-info-subtle', WCAG_AA.text],
]

describe('contraste dos tokens de cor (WCAG AA)', () => {
  describe.each(['light', 'dark'] as const)('tema %s', (theme) => {
    it.each(pairs)('%s sobre %s', (foreground, background, minimum) => {
      const ratio = contrastRatio(resolve(foreground, theme), resolve(background, theme))
      expect(ratio, `${ratio.toFixed(2)}:1`).toBeGreaterThanOrEqual(minimum)
    })
  })
})
