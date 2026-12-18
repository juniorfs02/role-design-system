<script setup lang="ts">
import { computed, nextTick, reactive, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { Plus, Trash } from '@lucide/vue'
import { Button, Input, Textarea, useToast } from '@/design-system'
import { useRolesStore } from '../stores/roles'
import type { NovoRole } from '../types'
import { hojeIso } from '../utils/datas'
import {
  LIMITE_DESCRICAO,
  LIMITE_TITULO,
  MAX_DATAS,
  MAX_LUGARES,
  MIN_DATAS,
  temErros,
  validarRole,
} from '../utils/validarRole'

const store = useRolesStore()
const router = useRouter()
const toast = useToast()

const form = reactive<NovoRole>({
  titulo: '',
  descricao: '',
  datas: [
    { data: '', hora: '' },
    { data: '', hora: '' },
  ],
  lugares: [],
})

// Os erros só aparecem depois da primeira tentativa de enviar;
// a partir daí eles se atualizam enquanto a pessoa corrige.
const tentouEnviar = ref(false)
const erros = computed(() => (tentouEnviar.value ? validarRole(form) : { datas: [], lugares: [] }))

const formulario = ref<HTMLFormElement>()
const hoje = hojeIso()

function adicionarData() {
  form.datas.push({ data: '', hora: '' })
}

function removerData(indice: number) {
  form.datas.splice(indice, 1)
}

function adicionarLugar() {
  form.lugares.push('')
}

function removerLugar(indice: number) {
  form.lugares.splice(indice, 1)
}

async function enviar() {
  tentouEnviar.value = true
  if (temErros(validarRole(form))) {
    await nextTick()
    formulario.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    return
  }

  const role = store.criar(form)
  toast.sucesso('Rolê criado! Agora é só chamar a galera.')
  router.push(`/role/${role.id}`)
}
</script>

<template>
  <div class="criar">
    <h1 tabindex="-1">Criar rolê</h1>

    <form ref="formulario" class="criar__form" novalidate @submit.prevent="enviar">
      <Input
        v-model="form.titulo"
        label="Nome do rolê"
        placeholder="Ex.: Churrasco na casa do Jão"
        required
        :maxlength="LIMITE_TITULO"
        :error="erros.titulo"
      />

      <Textarea
        v-model="form.descricao"
        label="Descrição"
        hint="Opcional. Horário, o que levar, como chegar..."
        :maxlength="LIMITE_DESCRICAO"
        :error="erros.descricao"
      />

      <fieldset class="criar__grupo">
        <legend>Opções de data</legend>
        <p class="criar__ajuda">
          Coloque de {{ MIN_DATAS }} a {{ MAX_DATAS }} opções. A galera vota na melhor.
        </p>

        <div v-for="(opcao, i) in form.datas" :key="i" class="criar__linha">
          <Input
            v-model="opcao.data"
            type="date"
            :label="`Data ${i + 1}`"
            :min="hoje"
            required
            :error="erros.datas[i]"
          />
          <Input v-model="opcao.hora" type="time" label="Horário (opcional)" />
          <Button
            v-if="form.datas.length > MIN_DATAS"
            variant="ghost"
            :icon="Trash"
            :aria-label="`Remover data ${i + 1}`"
            class="criar__remover"
            @click="removerData(i)"
          />
        </div>

        <Button
          variant="secondary"
          size="sm"
          :icon="Plus"
          :disabled="form.datas.length >= MAX_DATAS"
          @click="adicionarData"
        >
          Adicionar data
        </Button>
      </fieldset>

      <fieldset class="criar__grupo">
        <legend>Lugares</legend>
        <p class="criar__ajuda">
          Opcional. Se ainda não sabem onde vai ser, coloque até {{ MAX_LUGARES }} opções para
          votar.
        </p>

        <div v-for="(_, i) in form.lugares" :key="i" class="criar__linha criar__linha--lugar">
          <Input
            v-model="form.lugares[i]"
            :label="`Lugar ${i + 1}`"
            placeholder="Ex.: Casa da Bia"
            :maxlength="LIMITE_TITULO"
            :error="erros.lugares[i]"
          />
          <Button
            variant="ghost"
            :icon="Trash"
            :aria-label="`Remover lugar ${i + 1}`"
            class="criar__remover"
            @click="removerLugar(i)"
          />
        </div>

        <Button
          variant="secondary"
          size="sm"
          :icon="Plus"
          :disabled="form.lugares.length >= MAX_LUGARES"
          @click="adicionarLugar"
        >
          Adicionar lugar
        </Button>
      </fieldset>

      <div class="criar__acoes">
        <Button :as="RouterLink" to="/" variant="ghost">Cancelar</Button>
        <Button type="submit" size="lg">Criar rolê</Button>
      </div>
    </form>
  </div>
</template>

<style scoped>
.criar {
  display: grid;
  gap: var(--space-8);
  max-width: var(--content-width-narrow);
}

.criar h1 {
  font-size: var(--font-size-4xl);
}

.criar__form {
  display: grid;
  gap: var(--space-8);
}

.criar__grupo {
  display: grid;
  justify-items: start;
  gap: var(--space-4);
  margin: 0;
  padding: var(--space-5);
  border: var(--border-width-thick) solid var(--color-border-strong);
  border-radius: var(--radius-lg);
}

.criar__grupo legend {
  padding: 0 var(--space-2);
  font-family: var(--font-display);
  font-size: var(--font-size-xl);
}

.criar__ajuda {
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
}

.criar__linha {
  display: grid;
  grid-template-columns: 1fr 10rem auto;
  align-items: start;
  gap: var(--space-3);
  width: 100%;
}

.criar__linha--lugar {
  grid-template-columns: 1fr auto;
}

/* Alinha o botão de remover com o campo (pula a altura do label) */
.criar__remover {
  margin-top: calc(var(--font-size-md) * var(--line-height-normal) + var(--space-2));
}

.criar__acoes {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-3);
}

@media (max-width: 30rem) {
  .criar__linha {
    grid-template-columns: 1fr auto;
  }

  .criar__linha > :nth-child(2) {
    grid-column: 1;
  }
}
</style>
