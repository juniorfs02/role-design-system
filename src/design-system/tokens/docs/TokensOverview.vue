<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { contrastRatio } from '../contrast'
import { readTokens, rgbToHex, type Token } from './readTokens'

const semanticColors = ref<Token[]>([])
const paletteColors = ref<Token[]>([])
const fontSizes = ref<Token[]>([])
const fontWeights = ref<Token[]>([])
const lineHeights = ref<Token[]>([])
const spaces = ref<Token[]>([])
const radii = ref<Token[]>([])
const shadows = ref<Token[]>([])
const durations = ref<Token[]>([])
const easings = ref<Token[]>([])

/** Valor final (hex) de cada token de cor no tema atual. */
const resolved = ref<Record<string, string>>({})
const probe = ref<HTMLElement>()

function resolveColors() {
  const element = probe.value
  if (!element) return
  const result: Record<string, string> = {}
  for (const token of [...semanticColors.value, ...paletteColors.value]) {
    element.style.color = `var(${token.name})`
    result[token.name] = rgbToHex(getComputedStyle(element).color)
  }
  resolved.value = result
}

const paletteGroups = computed(() => {
  const groups = new Map<string, Token[]>()
  for (const token of paletteColors.value) {
    const family = token.name.replace('--palette-', '').split('-')[0] ?? ''
    groups.set(family, [...(groups.get(family) ?? []), token])
  }
  return [...groups]
})

/** Tokens de texto em que vale mostrar o contraste (o desabilitado é isento na WCAG). */
const contrastTokens = ['--color-text', '--color-text-muted', '--color-primary']

function contrastOnBackground(name: string): string {
  const color = resolved.value[name]
  const background = resolved.value['--color-bg']
  if (!color || !background) return ''
  return `${contrastRatio(color, background).toFixed(2)}:1 sobre o fundo`
}

let observer: MutationObserver | undefined
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)')

onMounted(() => {
  semanticColors.value = readTokens('--color-')
  paletteColors.value = readTokens('--palette-')
  fontSizes.value = readTokens('--font-size-')
  fontWeights.value = readTokens('--font-weight-')
  lineHeights.value = readTokens('--line-height-')
  spaces.value = readTokens('--space-')
  radii.value = readTokens('--radius-')
  shadows.value = readTokens('--shadow-')
  durations.value = readTokens('--duration-')
  easings.value = readTokens('--ease-')
  resolveColors()

  observer = new MutationObserver(resolveColors)
  observer.observe(document.documentElement, { attributeFilter: ['data-theme'] })
  darkQuery.addEventListener('change', resolveColors)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  darkQuery.removeEventListener('change', resolveColors)
})
</script>

<template>
  <div class="tokens">
    <span ref="probe" hidden />

    <header class="tokens__header">
      <h1>Tokens</h1>
      <p>
        A base visual do Rolê. Os componentes usam só os tokens semânticos; a paleta base fica por
        trás deles e muda de papel conforme o tema. Troque o tema na barra de ferramentas para ver
        os valores do escuro.
      </p>
    </header>

    <section class="tokens__section" aria-labelledby="semantic-title">
      <h2 id="semantic-title">Cores semânticas</h2>
      <ul class="swatches">
        <li v-for="token in semanticColors" :key="token.name" class="swatch">
          <span class="swatch__color" :style="{ background: `var(${token.name})` }" />
          <code class="swatch__name">{{ token.name }}</code>
          <span class="swatch__meta">{{ resolved[token.name] }}</span>
          <span v-if="contrastTokens.includes(token.name)" class="swatch__meta">
            {{ contrastOnBackground(token.name) }}
          </span>
        </li>
      </ul>
    </section>

    <section class="tokens__section" aria-labelledby="palette-title">
      <h2 id="palette-title">Paleta base</h2>
      <div v-for="[family, tokens] in paletteGroups" :key="family" class="palette">
        <h3 class="palette__name">{{ family }}</h3>
        <ul class="palette__row">
          <li v-for="token in tokens" :key="token.name" class="palette__step">
            <span class="palette__color" :style="{ background: `var(${token.name})` }" />
            <code>{{ token.name.split('-').pop() }}</code>
            <span class="swatch__meta">{{ token.value }}</span>
          </li>
        </ul>
      </div>
    </section>

    <section class="tokens__section" aria-labelledby="type-title">
      <h2 id="type-title">Tipografia</h2>
      <div class="families">
        <div class="family">
          <code>--font-display</code>
          <p class="family__sample family__sample--display">Churrasco no sábado?</p>
          <p class="swatch__meta">Bricolage Grotesque, para títulos</p>
        </div>
        <div class="family">
          <code>--font-body</code>
          <p class="family__sample">Quem leva o carvão, o gelo e a farofa.</p>
          <p class="swatch__meta">Atkinson Hyperlegible Next, para texto</p>
        </div>
      </div>

      <h3 class="tokens__subtitle">Tamanhos</h3>
      <ul class="type-scale">
        <li v-for="token in fontSizes" :key="token.name" class="type-scale__row">
          <code>{{ token.name }}</code>
          <span class="swatch__meta">{{ token.value }}</span>
          <span class="type-scale__sample" :style="{ fontSize: `var(${token.name})` }">
            Bora marcar o rolê
          </span>
        </li>
      </ul>

      <h3 class="tokens__subtitle">Pesos e alturas de linha</h3>
      <ul class="pill-list">
        <li
          v-for="token in fontWeights"
          :key="token.name"
          :style="{ fontWeight: `var(${token.name})` }"
        >
          <code>{{ token.name }}</code> {{ token.value }}
        </li>
        <li v-for="token in lineHeights" :key="token.name">
          <code>{{ token.name }}</code> {{ token.value }}
        </li>
      </ul>
    </section>

    <section class="tokens__section" aria-labelledby="space-title">
      <h2 id="space-title">Espaçamento (escala de 4px)</h2>
      <ul class="spaces">
        <li v-for="token in spaces" :key="token.name" class="spaces__row">
          <code>{{ token.name }}</code>
          <span class="swatch__meta">{{ token.value }}</span>
          <span class="spaces__bar" :style="{ width: `var(${token.name})` }" />
        </li>
      </ul>
    </section>

    <section class="tokens__section" aria-labelledby="shape-title">
      <h2 id="shape-title">Raios e sombras</h2>
      <ul class="shapes">
        <li v-for="token in radii" :key="token.name" class="shape">
          <span class="shape__box" :style="{ borderRadius: `var(${token.name})` }" />
          <code>{{ token.name }}</code>
        </li>
        <li v-for="token in shadows" :key="token.name" class="shape">
          <span
            class="shape__box shape__box--shadow"
            :style="{ boxShadow: `var(${token.name})` }"
          />
          <code>{{ token.name }}</code>
        </li>
      </ul>
    </section>

    <section class="tokens__section" aria-labelledby="motion-title">
      <h2 id="motion-title">Movimento</h2>
      <p class="swatch__meta">Com prefers-reduced-motion ativo, todas as durações viram 0ms.</p>
      <ul class="pill-list">
        <li v-for="token in [...durations, ...easings]" :key="token.name">
          <code>{{ token.name }}</code> {{ token.value }}
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.tokens {
  display: grid;
  gap: var(--space-12);
  max-width: var(--content-width);
  margin: 0 auto;
  padding: var(--space-10) var(--space-6);
  color: var(--color-text);
}

.tokens__header {
  display: grid;
  gap: var(--space-3);
  max-width: var(--content-width-narrow);
}

.tokens__header h1 {
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-black);
}

.tokens__header p {
  color: var(--color-text-muted);
}

.tokens__section {
  display: grid;
  gap: var(--space-5);
}

.tokens__section h2 {
  font-size: var(--font-size-2xl);
  padding-bottom: var(--space-2);
  border-bottom: var(--border-width-thick) solid var(--color-border);
}

.tokens__subtitle,
.palette__name {
  font-size: var(--font-size-lg);
}

.palette__name {
  text-transform: capitalize;
}

ul {
  margin: 0;
  padding: 0;
  list-style: none;
}

code {
  font-family: var(--font-mono);
  font-size: var(--font-size-sm);
}

.swatch__meta {
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
}

.swatches {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(14rem, 1fr));
  gap: var(--space-4);
}

.swatch {
  display: grid;
  gap: var(--space-1);
  padding: var(--space-3);
  background: var(--color-surface);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-md);
}

.swatch__color {
  height: var(--space-12);
  margin-bottom: var(--space-2);
  border-radius: var(--radius-sm);
  border: var(--border-width) solid var(--color-border);
}

.palette {
  display: grid;
  gap: var(--space-2);
}

.palette__row {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(5.5rem, 1fr));
  gap: var(--space-2);
}

.palette__step {
  display: grid;
  gap: var(--space-1);
}

.palette__color {
  height: var(--space-12);
  border-radius: var(--radius-sm);
  border: var(--border-width) solid var(--color-border);
}

.families {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
  gap: var(--space-4);
}

.family {
  display: grid;
  gap: var(--space-2);
  padding: var(--space-5);
  background: var(--color-surface);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-lg);
}

.family__sample {
  font-size: var(--font-size-2xl);
  line-height: var(--line-height-snug);
}

.family__sample--display {
  font-family: var(--font-display);
  font-weight: var(--font-weight-black);
  letter-spacing: var(--letter-spacing-tight);
}

.type-scale__row {
  display: grid;
  grid-template-columns: 10rem 5rem 1fr;
  align-items: baseline;
  gap: var(--space-4);
  padding: var(--space-2) 0;
  border-bottom: var(--border-width) solid var(--color-border);
}

.type-scale__sample {
  font-family: var(--font-display);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
}

.pill-list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.pill-list li {
  padding: var(--space-1) var(--space-3);
  background: var(--color-surface-muted);
  border-radius: var(--radius-pill);
}

.spaces__row {
  display: grid;
  grid-template-columns: 8rem 5rem 1fr;
  align-items: center;
  gap: var(--space-4);
}

.spaces__bar {
  height: var(--space-4);
  background: var(--color-primary);
  border-radius: var(--radius-sm);
}

.shapes {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-6);
}

.shape {
  display: grid;
  justify-items: center;
  gap: var(--space-2);
}

.shape__box {
  width: var(--space-20);
  height: var(--space-20);
  background: var(--color-primary-subtle);
  border: var(--border-width-thick) solid var(--color-primary);
}

.shape__box--shadow {
  background: var(--color-surface-raised);
  border: none;
  border-radius: var(--radius-md);
}
</style>
