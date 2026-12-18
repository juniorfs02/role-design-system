<script setup lang="ts">
import { computed, ref } from 'vue'
import { Copy, UserPlus } from '@lucide/vue'
import { Button, Input, Modal, Tag, useToast } from '@/design-system'
import { EU } from '../data/seed'
import { useRolesStore } from '../stores/roles'
import type { Role } from '../types'

const props = defineProps<{ role: Role }>()
const aberto = defineModel<boolean>('open', { default: false })

const store = useRolesStore()
const toast = useToast()

// Link de mentira: o app não tem back-end, então ninguém de fato recebe o convite
const link = computed(() => `https://role.example/convite/${props.role.id.slice(0, 8)}`)

const nome = ref('')
const erro = ref('')

async function copiarLink() {
  try {
    await navigator.clipboard.writeText(link.value)
    toast.sucesso('Link copiado. Agora é só colar no grupo.')
  } catch {
    toast.erro('Não deu para copiar. Selecione o link e copie na mão.')
  }
}

function adicionar() {
  const nomeLimpo = nome.value.trim()
  if (!nomeLimpo) {
    erro.value = 'Escreva o nome de quem vai.'
    return
  }
  const jaEsta = props.role.participantes.some(
    (p) => p.nome.toLowerCase() === nomeLimpo.toLowerCase(),
  )
  if (jaEsta) {
    erro.value = `${nomeLimpo} já está no rolê.`
    return
  }
  store.adicionarParticipante(props.role.id, nomeLimpo)
  toast.sucesso(`${nomeLimpo} entrou no rolê.`)
  nome.value = ''
  erro.value = ''
}

function remover(id: string, nomeParticipante: string) {
  store.removerParticipante(props.role.id, id)
  toast.info(`${nomeParticipante} saiu do rolê.`)
}
</script>

<template>
  <Modal
    v-model:open="aberto"
    title="Convidar a galera"
    description="Mande o link no grupo ou adicione os nomes de quem vai."
  >
    <div class="convite">
      <div class="convite__link">
        <Input :model-value="link" label="Link do convite" readonly />
        <Button variant="secondary" :icon="Copy" class="convite__copiar" @click="copiarLink">
          Copiar
        </Button>
      </div>

      <form class="convite__form" novalidate @submit.prevent="adicionar">
        <!-- Foco começa aqui: é o que a pessoa mais vai usar no modal -->
        <Input
          v-model="nome"
          label="Nome"
          placeholder="Ex.: Bia"
          :maxlength="30"
          :error="erro"
          autofocus
        />
        <Button type="submit" :icon="UserPlus" class="convite__adicionar">Adicionar</Button>
      </form>

      <div>
        <h3 class="convite__subtitulo">Quem vai ({{ role.participantes.length }})</h3>
        <ul class="convite__pessoas">
          <li v-for="pessoa in role.participantes" :key="pessoa.id">
            <Tag
              :label="pessoa.nome"
              :removable="pessoa.id !== EU"
              @remove="remover(pessoa.id, pessoa.nome)"
            />
          </li>
        </ul>
      </div>
    </div>

    <template #footer>
      <Button @click="aberto = false">Pronto</Button>
    </template>
  </Modal>
</template>

<style scoped>
.convite {
  display: grid;
  gap: var(--space-6);
}

.convite__link,
.convite__form {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: start;
  gap: var(--space-3);
}

.convite__copiar,
.convite__adicionar {
  margin-top: calc(var(--font-size-md) * var(--line-height-normal) + var(--space-2));
}

.convite__subtitulo {
  margin-bottom: var(--space-3);
  font-family: var(--font-body);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-bold);
}

.convite__pessoas {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}
</style>
