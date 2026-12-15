<script setup lang="ts">
const coresTema = [
  '--color-bg',
  '--color-surface',
  '--color-surface-muted',
  '--color-text',
  '--color-text-muted',
  '--color-text-disabled',
  '--color-border',
  '--color-border-strong',
  '--color-primary',
  '--color-primary-hover',
  '--color-primary-subtle',
  '--color-accent',
  '--color-accent-subtle',
  '--color-link',
  '--color-success',
  '--color-success-subtle',
  '--color-warning',
  '--color-warning-subtle',
  '--color-danger',
  '--color-danger-subtle',
  '--color-info',
  '--color-info-subtle',
  '--color-focus-ring',
]

const paleta = {
  gray: ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950'],
  yellow: ['100', '200', '300', '400', '500', '600', '800', '950'],
  pink: ['100', '300', '400', '600', '800', '950'],
  green: ['100', '300', '600', '800', '950'],
  orange: ['100', '300', '600', '800', '950'],
  red: ['100', '300', '600', '800', '950'],
  blue: ['100', '300', '600', '800', '950'],
}

const tamanhos = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl']
const espacos = ['1', '2', '3', '4', '5', '6', '8', '10', '12', '16', '20']
const raios = ['sm', 'md', 'lg', 'pill']
const sombras = ['sm', 'md', 'lg', 'float']
</script>

<template>
  <div class="tokens">
    <h1>Tokens</h1>
    <p class="intro">
      Variáveis CSS do design system. As cores do tema mudam no modo escuro (troque no menu de tema
      da barra do Storybook).
    </p>

    <h2>Cores do tema</h2>
    <div class="cores">
      <div v-for="cor in coresTema" :key="cor" class="cor">
        <div class="amostra" :style="{ background: `var(${cor})` }"></div>
        <code>{{ cor }}</code>
      </div>
    </div>

    <h2>Paleta</h2>
    <div v-for="(tons, nome) in paleta" :key="nome" class="paleta">
      <h3>{{ nome }}</h3>
      <div class="tons">
        <div v-for="tom in tons" :key="tom" class="tom">
          <div class="tom-cor" :style="{ background: `var(--palette-${nome}-${tom})` }"></div>
          <span>{{ tom }}</span>
        </div>
      </div>
    </div>

    <h2>Tipografia</h2>
    <p class="titulo-exemplo">Churrasco do Jão</p>
    <p>
      Títulos em <strong>Big Shoulders Display</strong>, texto em
      <strong>Atkinson Hyperlegible Next</strong>.
    </p>
    <table>
      <tr v-for="tamanho in tamanhos" :key="tamanho">
        <td>
          <code>--font-size-{{ tamanho }}</code>
        </td>
        <td :style="{ fontSize: `var(--font-size-${tamanho})` }">Sábado</td>
      </tr>
    </table>

    <h2>Espaçamento</h2>
    <p class="intro">Escala de 4px: --space-1 = 4px, --space-2 = 8px e assim por diante.</p>
    <table>
      <tr v-for="espaco in espacos" :key="espaco">
        <td>
          <code>--space-{{ espaco }}</code>
        </td>
        <td>
          <div class="barra" :style="{ width: `var(--space-${espaco})` }"></div>
        </td>
      </tr>
    </table>

    <h2>Raios e sombras</h2>
    <div class="formas">
      <div v-for="raio in raios" :key="raio" class="forma-item">
        <div class="forma" :style="{ borderRadius: `var(--radius-${raio})` }"></div>
        <code>--radius-{{ raio }}</code>
      </div>
      <div v-for="sombra in sombras" :key="sombra" class="forma-item">
        <div class="forma forma--sombra" :style="{ boxShadow: `var(--shadow-${sombra})` }"></div>
        <code>--shadow-{{ sombra }}</code>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tokens {
  max-width: var(--content-width);
  margin: 0 auto;
  padding: var(--space-8) var(--space-6) var(--space-16);
}

h1 {
  font-size: var(--font-size-5xl);
}

h2 {
  margin: var(--space-12) 0 var(--space-4);
  font-size: var(--font-size-3xl);
}

h3 {
  margin-bottom: var(--space-2);
  font-size: var(--font-size-xl);
}

.intro {
  margin-top: var(--space-2);
  color: var(--color-text-muted);
}

code {
  font-family: var(--font-mono);
  font-size: var(--font-size-sm);
}

.cores {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
  gap: var(--space-3) var(--space-6);
}

.cor {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.amostra {
  flex-shrink: 0;
  width: var(--space-10);
  height: var(--space-10);
  border: var(--border-width-thick) solid var(--color-border-strong);
}

.paleta {
  margin-bottom: var(--space-4);
}

.tons {
  display: flex;
}

.tom {
  flex: 1;
  font-size: var(--font-size-xs);
}

.tom-cor {
  height: var(--space-12);
  border-block: var(--border-width-thick) solid var(--color-border-strong);
}

.tom:first-child .tom-cor {
  border-left: var(--border-width-thick) solid var(--color-border-strong);
}

.tom:last-child .tom-cor {
  border-right: var(--border-width-thick) solid var(--color-border-strong);
}

.titulo-exemplo {
  margin-bottom: var(--space-2);
  font-family: var(--font-display);
  font-size: var(--font-size-5xl);
  font-weight: var(--font-weight-black);
  line-height: var(--line-height-tight);
  text-transform: uppercase;
}

table {
  margin-top: var(--space-4);
  border-collapse: collapse;
}

td {
  padding: var(--space-2) var(--space-6) var(--space-2) 0;
  border-bottom: var(--border-width) solid var(--color-border);
}

.barra {
  height: var(--space-4);
  background: var(--color-accent);
}

.formas {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-8);
}

.forma-item {
  display: grid;
  gap: var(--space-2);
}

.forma {
  width: var(--space-20);
  height: var(--space-16);
  background: var(--color-primary);
  border: var(--border-width-thick) solid var(--color-border-strong);
}

.forma--sombra {
  background: var(--color-surface);
}
</style>
