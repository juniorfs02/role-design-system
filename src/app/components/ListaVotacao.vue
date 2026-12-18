<script setup lang="ts">
import { computed } from 'vue'
import { Check } from '@lucide/vue'
import { Badge, Button, Checkbox } from '@/design-system'
import { EU } from '../data/seed'

export interface OpcaoVotacao {
  id: string
  rotulo: string
  votos: string[]
}

const props = defineProps<{
  titulo: string
  opcoes: OpcaoVotacao[]
  escolhidaId: string | null
  totalParticipantes: number
  textoVoto: string // "Eu posso", "Eu topo"...
}>()

const emit = defineEmits<{ votar: [id: string]; escolher: [id: string] }>()

const maiorVotacao = computed(() => Math.max(0, ...props.opcoes.map((o) => o.votos.length)))

function porcentagem(opcao: OpcaoVotacao) {
  if (!props.totalParticipantes) return 0
  return Math.round((opcao.votos.length / props.totalParticipantes) * 100)
}
</script>

<template>
  <section class="votacao">
    <h2 class="votacao__titulo">{{ titulo }}</h2>
    <ul class="votacao__lista">
      <li
        v-for="opcao in opcoes"
        :key="opcao.id"
        class="opcao"
        :class="{ 'opcao--escolhida': opcao.id === escolhidaId }"
      >
        <div class="opcao__topo">
          <strong class="opcao__rotulo">{{ opcao.rotulo }}</strong>
          <Badge v-if="opcao.id === escolhidaId" variant="success" :icon="Check">Escolhida</Badge>
          <Badge
            v-else-if="!escolhidaId && maiorVotacao > 0 && opcao.votos.length === maiorVotacao"
            variant="accent"
          >
            Mais votada
          </Badge>
        </div>

        <div class="opcao__barra" aria-hidden="true">
          <span :style="{ width: `${porcentagem(opcao)}%` }"></span>
        </div>
        <p class="opcao__contagem">
          {{ opcao.votos.length }} de {{ totalParticipantes }}
          {{ opcao.votos.length === 1 ? 'voto' : 'votos' }}
        </p>

        <div class="opcao__acoes">
          <!-- aria-label começa com o texto visível e diz qual é a opção -->
          <Checkbox
            :model-value="opcao.votos.includes(EU)"
            :label="textoVoto"
            :aria-label="`${textoVoto}: ${opcao.rotulo}`"
            @update:model-value="emit('votar', opcao.id)"
          />
          <Button
            v-if="opcao.id !== escolhidaId"
            variant="secondary"
            size="sm"
            :aria-label="`Escolher ${opcao.rotulo}`"
            @click="emit('escolher', opcao.id)"
          >
            Escolher
          </Button>
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.votacao {
  display: grid;
  gap: var(--space-4);
}

.votacao__titulo {
  font-size: var(--font-size-xl);
}

.votacao__lista {
  display: grid;
  gap: var(--space-3);
  margin: 0;
  padding: 0;
  list-style: none;
}

.opcao {
  display: grid;
  gap: var(--space-2);
  padding: var(--space-4);
  background: var(--color-surface);
  border: var(--border-width-thick) solid var(--color-border-strong);
  border-radius: var(--radius-md);
}

.opcao--escolhida {
  box-shadow: var(--shadow-md);
  border-color: var(--color-success);
}

.opcao__topo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
}

.opcao__rotulo {
  font-size: var(--font-size-lg);
}

.opcao__rotulo::first-letter {
  text-transform: uppercase;
}

.opcao__barra {
  height: var(--space-3);
  background: var(--color-surface-muted);
  border: var(--border-width) solid var(--color-border-strong);
  border-radius: var(--radius-pill);
  overflow: hidden;
}

.opcao__barra span {
  display: block;
  height: 100%;
  background: var(--color-primary);
  transition: width var(--duration-base) var(--ease-standard);
}

.opcao__contagem {
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
}

.opcao__acoes {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}
</style>
