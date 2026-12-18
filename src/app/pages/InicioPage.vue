<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Plus, RotateCcw } from '@lucide/vue'
import { Button, ConfirmModal, useToast } from '@/design-system'
import RoleCard from '../components/RoleCard.vue'
import { useRolesStore } from '../stores/roles'
import { dataEscolhida, statusDoRole } from '../utils/status'
import type { Role } from '../types'

const store = useRolesStore()
const toast = useToast()

const porData = (a: Role, b: Role) =>
  (dataEscolhida(a)?.data ?? '').localeCompare(dataEscolhida(b)?.data ?? '')

const proximos = computed(() =>
  store.roles.filter((role) => statusDoRole(role) === 'confirmado').sort(porData),
)
const emVotacao = computed(() => store.roles.filter((role) => statusDoRole(role) === 'votacao'))
const jaRolaram = computed(() =>
  store.roles.filter((role) => statusDoRole(role) === 'realizado').sort((a, b) => porData(b, a)),
)

const grupos = computed(() =>
  [
    { id: 'proximos', titulo: 'Próximos', roles: proximos.value },
    { id: 'votacao', titulo: 'Em votação', roles: emVotacao.value },
    { id: 'passados', titulo: 'Já rolaram', roles: jaRolaram.value },
  ].filter((grupo) => grupo.roles.length > 0),
)

const confirmarRestauracao = ref(false)

function restaurar() {
  store.restaurarExemplos()
  confirmarRestauracao.value = false
  toast.sucesso('Dados de exemplo restaurados.')
}
</script>

<template>
  <div class="inicio">
    <header class="inicio__cabecalho">
      <div>
        <h1 tabindex="-1">Seus rolês</h1>
        <p class="inicio__subtitulo">Marque a data, decida o lugar e divida quem leva o quê.</p>
      </div>
      <Button :as="RouterLink" to="/novo" :icon="Plus" size="lg">Criar rolê</Button>
    </header>

    <section v-for="grupo in grupos" :key="grupo.id" :aria-labelledby="`grupo-${grupo.id}`">
      <h2 :id="`grupo-${grupo.id}`" class="inicio__grupo">
        {{ grupo.titulo }}
        <span class="inicio__contagem">{{ grupo.roles.length }}</span>
      </h2>
      <ul class="inicio__lista">
        <RoleCard v-for="role in grupo.roles" :key="role.id" :role="role" />
      </ul>
    </section>

    <div v-if="store.roles.length === 0" class="inicio__vazio">
      <h2>Nenhum rolê por aqui</h2>
      <p>Crie o primeiro ou traga de volta os exemplos.</p>
    </div>

    <footer class="inicio__rodape">
      <p>Os dados ficam só neste navegador.</p>
      <Button variant="secondary" size="sm" :icon="RotateCcw" @click="confirmarRestauracao = true">
        Restaurar dados de exemplo
      </Button>
    </footer>

    <ConfirmModal
      v-model:open="confirmarRestauracao"
      title="Restaurar os exemplos?"
      message="Os rolês que você criou ou mudou serão apagados e os de exemplo voltam ao estado original."
      confirm-label="Restaurar"
      danger
      @confirm="restaurar"
    />
  </div>
</template>

<style scoped>
.inicio {
  display: grid;
  gap: var(--space-10);
}

.inicio__cabecalho {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-4);
}

.inicio__cabecalho h1 {
  font-size: var(--font-size-4xl);
}

.inicio__subtitulo {
  margin-top: var(--space-2);
  color: var(--color-text-muted);
  font-size: var(--font-size-lg);
}

.inicio__grupo {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
  font-size: var(--font-size-2xl);
}

.inicio__contagem {
  display: inline-grid;
  place-items: center;
  min-width: var(--space-8);
  height: var(--space-8);
  padding: 0 var(--space-2);
  background: var(--color-text);
  color: var(--color-bg);
  border-radius: var(--radius-pill);
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-bold);
}

.inicio__lista {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 22rem), 1fr));
  gap: var(--space-5);
  margin: 0;
  padding: 0;
  list-style: none;
}

.inicio__vazio {
  display: grid;
  gap: var(--space-2);
  padding: var(--space-10) var(--space-6);
  text-align: center;
  border: var(--border-width-thick) dashed var(--color-border-strong);
  border-radius: var(--radius-lg);
}

.inicio__rodape {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding-top: var(--space-6);
  border-top: var(--border-width) solid var(--color-border);
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
}
</style>
