import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { NovoRole, Role } from '../types'
import { criarSeed, EU } from '../data/seed'

const CHAVE = 'role:dados'

function carregar(): Role[] {
  const salvo = localStorage.getItem(CHAVE)
  if (!salvo) return criarSeed()
  try {
    return JSON.parse(salvo) as Role[]
  } catch {
    // Se o JSON estiver corrompido, volta para os dados de exemplo
    return criarSeed()
  }
}

const novoId = () => crypto.randomUUID()

// Liga ou desliga o voto de alguém numa lista de votos
function alternarVoto(votos: string[], participanteId: string) {
  const indice = votos.indexOf(participanteId)
  if (indice === -1) votos.push(participanteId)
  else votos.splice(indice, 1)
}

export const useRolesStore = defineStore('roles', () => {
  const roles = ref<Role[]>(carregar())

  // Qualquer mudança nos rolês já é salva no localStorage
  watch(roles, (valor) => localStorage.setItem(CHAVE, JSON.stringify(valor)), { deep: true })

  function buscar(id: string) {
    return roles.value.find((role) => role.id === id)
  }

  function criar(dados: NovoRole) {
    const role: Role = {
      id: novoId(),
      titulo: dados.titulo.trim(),
      descricao: dados.descricao.trim(),
      criadoEm: new Date().toISOString(),
      participantes: [{ id: EU, nome: 'Você' }],
      opcoesData: dados.datas.map((d) => ({ id: novoId(), data: d.data, hora: d.hora, votos: [] })),
      opcoesLugar: dados.lugares.map((nome) => ({ id: novoId(), nome: nome.trim(), votos: [] })),
      dataEscolhidaId: null,
      lugarEscolhidoId: null,
      itens: [],
    }
    roles.value.unshift(role)
    // Devolve a versão reativa (a que está dentro da store)
    return roles.value[0]
  }

  function excluir(id: string) {
    roles.value = roles.value.filter((role) => role.id !== id)
  }

  function votarData(roleId: string, opcaoId: string, participanteId = EU) {
    const opcao = buscar(roleId)?.opcoesData.find((o) => o.id === opcaoId)
    if (opcao) alternarVoto(opcao.votos, participanteId)
  }

  function votarLugar(roleId: string, opcaoId: string, participanteId = EU) {
    const opcao = buscar(roleId)?.opcoesLugar.find((o) => o.id === opcaoId)
    if (opcao) alternarVoto(opcao.votos, participanteId)
  }

  function escolherData(roleId: string, opcaoId: string | null) {
    const role = buscar(roleId)
    if (role) role.dataEscolhidaId = opcaoId
  }

  function escolherLugar(roleId: string, opcaoId: string | null) {
    const role = buscar(roleId)
    if (role) role.lugarEscolhidoId = opcaoId
  }

  function adicionarParticipante(roleId: string, nome: string) {
    const role = buscar(roleId)
    if (!role) return
    const participante = { id: novoId(), nome: nome.trim() }
    role.participantes.push(participante)
    return participante
  }

  // Quem sai do rolê perde os votos e larga os itens que tinha assumido
  function removerParticipante(roleId: string, participanteId: string) {
    const role = buscar(roleId)
    if (!role || participanteId === EU) return
    role.participantes = role.participantes.filter((p) => p.id !== participanteId)
    for (const opcao of [...role.opcoesData, ...role.opcoesLugar]) {
      opcao.votos = opcao.votos.filter((id) => id !== participanteId)
    }
    for (const item of role.itens) {
      if (item.responsavelId === participanteId) item.responsavelId = null
    }
  }

  function adicionarItem(roleId: string, nome: string) {
    buscar(roleId)?.itens.push({ id: novoId(), nome: nome.trim(), responsavelId: null })
  }

  function removerItem(roleId: string, itemId: string) {
    const role = buscar(roleId)
    if (role) role.itens = role.itens.filter((item) => item.id !== itemId)
  }

  function definirResponsavel(roleId: string, itemId: string, participanteId: string | null) {
    const item = buscar(roleId)?.itens.find((i) => i.id === itemId)
    if (item) item.responsavelId = participanteId
  }

  function restaurarExemplos() {
    roles.value = criarSeed()
  }

  return {
    roles,
    buscar,
    criar,
    excluir,
    votarData,
    votarLugar,
    escolherData,
    escolherLugar,
    adicionarParticipante,
    removerParticipante,
    adicionarItem,
    removerItem,
    definirResponsavel,
    restaurarExemplos,
  }
})
