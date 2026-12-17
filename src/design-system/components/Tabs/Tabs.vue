<script setup lang="ts">
import { nextTick, ref, useId } from 'vue'

export interface Tab {
  id: string
  label: string
}

export interface TabsProps {
  tabs: Tab[]
  // Nome da lista de abas para leitores de tela (ex.: "Seções do rolê")
  label: string
}

const props = defineProps<TabsProps>()
const ativa = defineModel<string>({ required: true })

const prefixo = useId()
const botoes = ref<HTMLButtonElement[]>([])

const idDaAba = (id: string) => `${prefixo}-aba-${id}`
const idDoPainel = (id: string) => `${prefixo}-painel-${id}`

// Padrão WAI-ARIA: as setas mudam de aba (dando a volta), Home vai para a
// primeira e End para a última. A aba recebe o foco e já é selecionada.
async function aoApertarTecla(evento: KeyboardEvent, indice: number) {
  const total = props.tabs.length
  let proximo: number

  if (evento.key === 'ArrowRight') proximo = (indice + 1) % total
  else if (evento.key === 'ArrowLeft') proximo = (indice - 1 + total) % total
  else if (evento.key === 'Home') proximo = 0
  else if (evento.key === 'End') proximo = total - 1
  else return

  evento.preventDefault()
  ativa.value = props.tabs[proximo].id
  await nextTick()
  botoes.value[proximo]?.focus()
}
</script>

<template>
  <div class="tabs">
    <div role="tablist" :aria-label="label" class="tabs__list">
      <button
        v-for="(aba, indice) in tabs"
        :id="idDaAba(aba.id)"
        :key="aba.id"
        ref="botoes"
        type="button"
        role="tab"
        class="tabs__tab"
        :aria-selected="aba.id === ativa"
        :aria-controls="idDoPainel(aba.id)"
        :tabindex="aba.id === ativa ? 0 : -1"
        @click="ativa = aba.id"
        @keydown="aoApertarTecla($event, indice)"
      >
        {{ aba.label }}
      </button>
    </div>

    <div
      v-for="aba in tabs"
      v-show="aba.id === ativa"
      :id="idDoPainel(aba.id)"
      :key="aba.id"
      role="tabpanel"
      class="tabs__panel"
      :aria-labelledby="idDaAba(aba.id)"
      tabindex="0"
    >
      <slot :name="aba.id" />
    </div>
  </div>
</template>

<style scoped>
.tabs__list {
  display: flex;
  gap: var(--space-1);
  overflow-x: auto;
  border-bottom: var(--border-width-thick) solid var(--color-border-strong);
}

.tabs__tab {
  flex-shrink: 0;
  min-height: var(--control-height-md);
  padding: 0 var(--space-4);
  background: transparent;
  color: var(--color-text-muted);
  border: var(--border-width-thick) solid transparent;
  border-bottom: none;
  border-radius: var(--radius-md) var(--radius-md) 0 0;
  font-weight: var(--font-weight-bold);
  cursor: pointer;
  transition:
    background-color var(--duration-fast) var(--ease-standard),
    color var(--duration-fast) var(--ease-standard);
}

.tabs__tab:hover {
  background: var(--color-surface-muted);
  color: var(--color-text);
}

/* Aba ativa: "colada" no painel, com a faixa amarela em cima */
.tabs__tab[aria-selected='true'] {
  background: var(--color-surface);
  color: var(--color-text);
  border-color: var(--color-border-strong);
  box-shadow: inset 0 var(--space-1) 0 var(--color-primary);
}

.tabs__tab:focus-visible {
  outline-offset: calc(var(--focus-ring-width) * -1);
}

.tabs__panel {
  padding: var(--space-6) 0;
}

.tabs__panel:focus-visible {
  outline-offset: var(--space-1);
}
</style>
