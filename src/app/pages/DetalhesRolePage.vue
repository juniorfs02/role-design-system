<script setup lang="ts">
import { computed, ref, watchEffect } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { ArrowLeft, Trash, UserPlus } from '@lucide/vue'
import { Badge, Button, ConfirmModal, Tabs, Tag, useToast } from '@/design-system'
import ConviteModal from '../components/ConviteModal.vue'
import ListaItens from '../components/ListaItens.vue'
import ListaVotacao from '../components/ListaVotacao.vue'
import NaoEncontradoPage from './NaoEncontradoPage.vue'
import { EU } from '../data/seed'
import { useRolesStore } from '../stores/roles'
import { formatarData, formatarDataEHora } from '../utils/datas'
import { dataEscolhida, lugarEscolhido, NOME_STATUS, statusDoRole } from '../utils/status'

const props = defineProps<{ id: string }>()

const store = useRolesStore()
const router = useRouter()
const toast = useToast()

const role = computed(() => store.buscar(props.id))

watchEffect(() => {
  document.title = `${role.value?.titulo ?? 'Rolê não encontrado'} · Rolê`
})

const status = computed(() => (role.value ? statusDoRole(role.value) : 'votacao'))
const corDoStatus = { votacao: 'primary', confirmado: 'success', realizado: 'neutral' } as const

const quando = computed(() => {
  if (!role.value) return ''
  const data = dataEscolhida(role.value)
  if (data) return formatarDataEHora(data.data, data.hora)
  return `Em votação (${role.value.opcoesData.length} opções)`
})

const onde = computed(() => {
  if (!role.value) return ''
  const lugar = lugarEscolhido(role.value)
  if (lugar) return lugar.nome
  if (role.value.opcoesLugar.length) return `Em votação (${role.value.opcoesLugar.length} opções)`
  return 'A combinar'
})

const opcoesData = computed(
  () =>
    role.value?.opcoesData.map((o) => ({
      id: o.id,
      rotulo: formatarDataEHora(o.data, o.hora),
      votos: o.votos,
    })) ?? [],
)

const opcoesLugar = computed(
  () => role.value?.opcoesLugar.map((o) => ({ id: o.id, rotulo: o.nome, votos: o.votos })) ?? [],
)

const abas = [
  { id: 'detalhes', label: 'Detalhes' },
  { id: 'votacao', label: 'Votação' },
  { id: 'itens', label: 'Quem leva o quê' },
]
const abaAtiva = ref('detalhes')

const conviteAberto = ref(false)
const confirmarExclusao = ref(false)

function votarData(opcaoId: string) {
  if (!role.value) return
  store.votarData(role.value.id, opcaoId)
  const opcao = role.value.opcoesData.find((o) => o.id === opcaoId)
  if (!opcao) return
  const data = formatarData(opcao.data)
  if (opcao.votos.includes(EU)) toast.sucesso(`Voto registrado em ${data}`)
  else toast.info(`Voto retirado de ${data}`)
}

function votarLugar(opcaoId: string) {
  if (!role.value) return
  store.votarLugar(role.value.id, opcaoId)
  const opcao = role.value.opcoesLugar.find((o) => o.id === opcaoId)
  if (!opcao) return
  if (opcao.votos.includes(EU)) toast.sucesso(`Voto registrado em ${opcao.nome}.`)
  else toast.info(`Voto retirado de ${opcao.nome}.`)
}

function escolherData(opcaoId: string) {
  if (!role.value) return
  store.escolherData(role.value.id, opcaoId)
  toast.sucesso(`Data definida: ${quando.value}`)
}

function escolherLugar(opcaoId: string) {
  if (!role.value) return
  store.escolherLugar(role.value.id, opcaoId)
  toast.sucesso(`Lugar definido: ${onde.value}.`)
}

function removerParticipante(id: string, nome: string) {
  if (!role.value) return
  store.removerParticipante(role.value.id, id)
  toast.info(`${nome} saiu do rolê.`)
}

function excluir() {
  if (!role.value) return
  const titulo = role.value.titulo
  confirmarExclusao.value = false
  store.excluir(role.value.id)
  toast.sucesso(`"${titulo}" foi excluído.`)
  router.push('/')
}
</script>

<template>
  <NaoEncontradoPage v-if="!role" />

  <article v-else class="detalhes">
    <RouterLink to="/" class="detalhes__voltar">
      <ArrowLeft :size="18" aria-hidden="true" />
      Seus rolês
    </RouterLink>

    <header class="detalhes__cabecalho">
      <div class="detalhes__titulo">
        <h1 tabindex="-1">{{ role.titulo }}</h1>
        <Badge :variant="corDoStatus[status]">{{ NOME_STATUS[status] }}</Badge>
      </div>
      <div class="detalhes__acoes">
        <Button :icon="UserPlus" @click="conviteAberto = true">Convidar</Button>
        <Button variant="ghost" :icon="Trash" @click="confirmarExclusao = true">Excluir</Button>
      </div>
    </header>

    <dl class="resumo">
      <div>
        <dt>Quando</dt>
        <dd>{{ quando }}</dd>
      </div>
      <div>
        <dt>Onde</dt>
        <dd>{{ onde }}</dd>
      </div>
      <div>
        <dt>Quem</dt>
        <dd>
          {{ role.participantes.length }}
          {{ role.participantes.length === 1 ? 'pessoa' : 'pessoas' }}
        </dd>
      </div>
    </dl>

    <Tabs v-model="abaAtiva" :tabs="abas" label="Seções do rolê">
      <template #detalhes>
        <div class="aba-detalhes">
          <section>
            <h2 class="detalhes__secao">Sobre</h2>
            <p v-if="role.descricao" class="detalhes__descricao">{{ role.descricao }}</p>
            <p v-else class="detalhes__vazio">Sem descrição.</p>
          </section>

          <section>
            <h2 class="detalhes__secao">Quem vai</h2>
            <ul class="detalhes__pessoas">
              <li v-for="pessoa in role.participantes" :key="pessoa.id">
                <Tag
                  :label="pessoa.nome"
                  :removable="pessoa.id !== EU"
                  @remove="removerParticipante(pessoa.id, pessoa.nome)"
                />
              </li>
            </ul>
            <Button variant="secondary" size="sm" :icon="UserPlus" @click="conviteAberto = true">
              Chamar mais gente
            </Button>
          </section>
        </div>
      </template>

      <template #votacao>
        <div class="aba-votacao">
          <ListaVotacao
            titulo="Datas"
            :opcoes="opcoesData"
            :escolhida-id="role.dataEscolhidaId"
            :total-participantes="role.participantes.length"
            texto-voto="Eu posso"
            @votar="votarData"
            @escolher="escolherData"
          />
          <ListaVotacao
            v-if="opcoesLugar.length"
            titulo="Lugares"
            :opcoes="opcoesLugar"
            :escolhida-id="role.lugarEscolhidoId"
            :total-participantes="role.participantes.length"
            texto-voto="Eu topo"
            @votar="votarLugar"
            @escolher="escolherLugar"
          />
        </div>
      </template>

      <template #itens>
        <ListaItens :role="role" />
      </template>
    </Tabs>

    <ConviteModal v-model:open="conviteAberto" :role="role" />

    <ConfirmModal
      v-model:open="confirmarExclusao"
      title="Excluir rolê?"
      :message="`${role.titulo} vai ser apagado, com votos e itens. Não dá para desfazer.`"
      confirm-label="Excluir"
      danger
      @confirm="excluir"
    />
  </article>
</template>

<style scoped>
.detalhes {
  display: grid;
  gap: var(--space-6);
}

.detalhes__voltar {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  justify-self: start;
  color: var(--color-text);
  font-weight: var(--font-weight-bold);
}

.detalhes__cabecalho {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-4);
}

.detalhes__titulo {
  display: grid;
  justify-items: start;
  gap: var(--space-3);
}

.detalhes__titulo h1 {
  font-size: var(--font-size-4xl);
}

.detalhes__acoes {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.resumo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
  margin: 0;
  background: var(--color-surface);
  border: var(--border-width-thick) solid var(--color-border-strong);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}

.resumo > div {
  padding: var(--space-4) var(--space-5);
}

.resumo > div + div {
  border-left: var(--border-width) solid var(--color-border);
}

.resumo dt {
  color: var(--color-text-muted);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-bold);
}

.resumo dd {
  margin: var(--space-1) 0 0;
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-bold);
}

/* "sáb., 20 de dez." vira "Sáb., 20 de dez." */
.resumo dd::first-letter {
  text-transform: uppercase;
}

.aba-detalhes,
.aba-votacao {
  display: grid;
  gap: var(--space-8);
  max-width: var(--content-width-narrow);
}

.aba-detalhes section {
  display: grid;
  justify-items: start;
  gap: var(--space-3);
}

.detalhes__secao {
  font-size: var(--font-size-xl);
}

.detalhes__descricao {
  font-size: var(--font-size-lg);
  line-height: var(--line-height-relaxed);
}

.detalhes__vazio {
  color: var(--color-text-muted);
}

.detalhes__pessoas {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}

@media (max-width: 40rem) {
  .resumo > div + div {
    border-left: none;
    border-top: var(--border-width) solid var(--color-border);
  }
}
</style>
