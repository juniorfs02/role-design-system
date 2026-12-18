<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { MapPin, Users } from '@lucide/vue'
import { Badge, Card } from '@/design-system'
import type { Role } from '../types'
import { partesDaData } from '../utils/datas'
import { dataEscolhida, lugarEscolhido, NOME_STATUS, statusDoRole } from '../utils/status'

const props = defineProps<{ role: Role }>()

const status = computed(() => statusDoRole(props.role))
const data = computed(() => dataEscolhida(props.role))
const lugar = computed(() => lugarEscolhido(props.role))
const partes = computed(() => (data.value ? partesDaData(data.value.data) : null))

const corDoStatus = { votacao: 'primary', confirmado: 'success', realizado: 'neutral' } as const
</script>

<template>
  <Card as="li" interactive class="role-card" :class="`role-card--${status}`">
    <div class="role-card__conteudo">
      <!-- "Carimbo" com a data, estilo cartaz -->
      <div class="carimbo" aria-hidden="true">
        <template v-if="partes">
          <span class="carimbo__semana">{{ partes.semana }}</span>
          <span class="carimbo__dia">{{ partes.dia }}</span>
          <span class="carimbo__mes">{{ partes.mes }}</span>
        </template>
        <template v-else>
          <span class="carimbo__dia">?</span>
          <span class="carimbo__mes">{{ role.opcoesData.length }} datas</span>
        </template>
      </div>

      <div class="role-card__info">
        <h3 class="role-card__titulo">
          <RouterLink :to="`/role/${role.id}`" class="card__link">{{ role.titulo }}</RouterLink>
        </h3>

        <p class="role-card__quando">
          {{ partes ? `${partes.semana}, ${partes.dia} de ${partes.mes}` : 'Data em votação' }}
          <template v-if="data?.hora"> às {{ data.hora }}</template>
        </p>

        <ul class="role-card__detalhes">
          <li>
            <Users :size="16" aria-hidden="true" />
            {{ role.participantes.length }}
            {{ role.participantes.length === 1 ? 'pessoa' : 'pessoas' }}
          </li>
          <li v-if="lugar">
            <MapPin :size="16" aria-hidden="true" />
            {{ lugar.nome }}
          </li>
        </ul>

        <Badge :variant="corDoStatus[status]" class="role-card__status">
          {{ NOME_STATUS[status] }}
        </Badge>
      </div>
    </div>
  </Card>
</template>

<style scoped>
.role-card__conteudo {
  display: flex;
  gap: var(--space-4);
}

.carimbo {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 5rem;
  padding: var(--space-2);
  background: var(--color-primary);
  color: var(--color-on-primary);
  border: var(--border-width-thick) solid var(--color-border-strong);
  border-radius: var(--radius-md);
  text-transform: uppercase;
  line-height: var(--line-height-tight);
}

.role-card--votacao .carimbo {
  background: var(--color-surface-muted);
  color: var(--color-text);
  border-style: dashed;
}

.role-card--realizado .carimbo {
  background: var(--color-surface-muted);
  color: var(--color-text-muted);
}

.carimbo__dia {
  font-family: var(--font-display);
  font-size: var(--font-size-3xl);
}

.carimbo__semana,
.carimbo__mes {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-bold);
}

.role-card__info {
  display: grid;
  flex: 1;
  align-content: start;
  justify-items: start;
  gap: var(--space-2);
}

.role-card__titulo {
  font-size: var(--font-size-xl);
}

.role-card__quando {
  color: var(--color-text-muted);
  font-weight: var(--font-weight-medium);
}

.role-card__detalhes {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1) var(--space-4);
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: var(--font-size-sm);
}

.role-card__detalhes li {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
}
</style>
