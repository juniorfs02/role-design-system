<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { Moon, Sun } from '@lucide/vue'
import { Button, ToastRegion, salvarTema, temaAtual } from './design-system'

const tema = ref(temaAtual())

function trocarTema() {
  tema.value = tema.value === 'dark' ? 'light' : 'dark'
  salvarTema(tema.value)
}

// Ao trocar de página, o foco vai para o título novo. Assim quem usa leitor
// de tela ou teclado não fica "perdido" no link que acabou de clicar.
const route = useRoute()
let primeiraVisita = true
watch(
  () => route.fullPath,
  async () => {
    if (primeiraVisita) {
      primeiraVisita = false
      return
    }
    await nextTick()
    document.querySelector<HTMLElement>('main h1')?.focus()
  },
)
</script>

<template>
  <a href="#conteudo" class="pular-link">Pular para o conteúdo</a>

  <header class="topo">
    <div class="topo__conteudo">
      <RouterLink to="/" class="topo__marca">Rolê</RouterLink>
      <Button
        variant="ghost"
        :icon="tema === 'dark' ? Sun : Moon"
        :aria-label="tema === 'dark' ? 'Usar tema claro' : 'Usar tema escuro'"
        @click="trocarTema"
      />
    </div>
  </header>

  <main id="conteudo" class="conteudo">
    <RouterView />
  </main>

  <ToastRegion />
</template>

<style scoped>
.pular-link {
  position: absolute;
  top: var(--space-2);
  left: var(--space-2);
  z-index: var(--z-tooltip);
  padding: var(--space-2) var(--space-4);
  background: var(--color-primary);
  color: var(--color-on-primary);
  font-weight: var(--font-weight-bold);
  transform: translateY(-200%);
}

.pular-link:focus {
  transform: none;
}

.topo {
  border-bottom: var(--border-width-thick) solid var(--color-border-strong);
  background: var(--color-primary);
}

.topo__conteudo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: var(--content-width);
  margin: 0 auto;
  padding: var(--space-2) var(--space-4);
}

.topo__marca {
  font-family: var(--font-display);
  font-size: var(--font-size-2xl);
  color: var(--color-on-primary);
  text-decoration: none;
}

/* Botão fantasma em cima do amarelo: precisa do texto escuro nos dois temas */
.topo :deep(.button--ghost) {
  color: var(--color-on-primary);
}

.topo :deep(.button--ghost:hover) {
  background: var(--color-primary-hover);
}

.conteudo {
  max-width: var(--content-width);
  margin: 0 auto;
  padding: var(--space-8) var(--space-4) var(--space-16);
}

/* Os h1 recebem foco pelo código (tabindex="-1"), mas não precisam do contorno */
.conteudo :deep(h1:focus) {
  outline: none;
}
</style>
