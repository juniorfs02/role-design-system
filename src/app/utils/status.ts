import type { Role } from '../types'
import { hojeIso } from './datas'

export type StatusRole = 'votacao' | 'confirmado' | 'realizado'

export const NOME_STATUS: Record<StatusRole, string> = {
  votacao: 'Em votação',
  confirmado: 'Confirmado',
  realizado: 'Já rolou',
}

export function dataEscolhida(role: Role) {
  return role.opcoesData.find((opcao) => opcao.id === role.dataEscolhidaId)
}

export function lugarEscolhido(role: Role) {
  return role.opcoesLugar.find((opcao) => opcao.id === role.lugarEscolhidoId)
}

export function statusDoRole(role: Role, hoje = new Date()): StatusRole {
  const data = dataEscolhida(role)
  if (!data) return 'votacao'
  // Comparar "AAAA-MM-DD" como texto funciona porque o formato é ordenável
  return data.data < hojeIso(hoje) ? 'realizado' : 'confirmado'
}
