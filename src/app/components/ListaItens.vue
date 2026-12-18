<script setup lang="ts">
import { computed, ref } from 'vue'
import { Plus, Trash } from '@lucide/vue'
import { Button, Input, Select, useToast } from '@/design-system'
import { useRolesStore } from '../stores/roles'
import type { Role } from '../types'

const props = defineProps<{ role: Role }>()

const store = useRolesStore()
const toast = useToast()

const novoItem = ref('')
const erro = ref('')

const opcoesResponsavel = computed(() => [
  { value: '', label: 'Ninguém ainda' },
  ...props.role.participantes.map((p) => ({ value: p.id, label: p.nome })),
])

const combinados = computed(() => props.role.itens.filter((item) => item.responsavelId).length)

function adicionar() {
  const nome = novoItem.value.trim()
  if (!nome) {
    erro.value = 'Escreva o nome do item.'
    return
  }
  if (props.role.itens.some((item) => item.nome.toLowerCase() === nome.toLowerCase())) {
    erro.value = 'Esse item já está na lista.'
    return
  }
  store.adicionarItem(props.role.id, nome)
  novoItem.value = ''
  erro.value = ''
  toast.sucesso(`${nome} entrou na lista.`)
}

function definirResponsavel(itemId: string, nomeItem: string, participanteId: string) {
  store.definirResponsavel(props.role.id, itemId, participanteId || null)
  const pessoa = props.role.participantes.find((p) => p.id === participanteId)
  if (!pessoa) toast.info(`${nomeItem} ficou sem ninguém.`)
  else if (pessoa.nome === 'Você') toast.sucesso(`Você assumiu: ${nomeItem}.`)
  else toast.sucesso(`${pessoa.nome} vai levar: ${nomeItem}.`)
}

function remover(itemId: string, nomeItem: string) {
  store.removerItem(props.role.id, itemId)
  toast.info(`${nomeItem} saiu da lista.`)
}
</script>

<template>
  <div class="itens">
    <p class="itens__resumo">
      <strong>{{ combinados }} de {{ role.itens.length }}</strong> itens já têm alguém para levar.
    </p>

    <ul v-if="role.itens.length" class="itens__lista">
      <li v-for="item in role.itens" :key="item.id" class="item">
        <!-- O nome do item é o label do select: "Carvão: Rafa" -->
        <Select
          :model-value="item.responsavelId ?? ''"
          :label="item.nome"
          :options="opcoesResponsavel"
          @update:model-value="definirResponsavel(item.id, item.nome, $event)"
        />
        <Button
          variant="ghost"
          :icon="Trash"
          :aria-label="`Remover ${item.nome}`"
          class="item__remover"
          @click="remover(item.id, item.nome)"
        />
      </li>
    </ul>
    <p v-else class="itens__vazio">Nenhum item ainda. O que não pode faltar?</p>

    <form class="itens__novo" novalidate @submit.prevent="adicionar">
      <Input
        v-model="novoItem"
        label="Novo item"
        placeholder="Ex.: Gelo"
        :maxlength="40"
        :error="erro"
      />
      <Button type="submit" variant="secondary" :icon="Plus" class="itens__adicionar">
        Adicionar
      </Button>
    </form>
  </div>
</template>

<style scoped>
.itens {
  display: grid;
  gap: var(--space-6);
  max-width: var(--content-width-narrow);
}

.itens__resumo {
  color: var(--color-text-muted);
}

.itens__resumo strong {
  color: var(--color-text);
}

.itens__lista {
  display: grid;
  gap: var(--space-4);
  margin: 0;
  padding: 0;
  list-style: none;
}

.item,
.itens__novo {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: start;
  gap: var(--space-3);
}

/* Alinha os botões com o campo (pula a altura do label) */
.item__remover,
.itens__adicionar {
  margin-top: calc(var(--font-size-md) * var(--line-height-normal) + var(--space-2));
}

.itens__vazio {
  padding: var(--space-6);
  text-align: center;
  border: var(--border-width-thick) dashed var(--color-border-strong);
  border-radius: var(--radius-md);
}
</style>
