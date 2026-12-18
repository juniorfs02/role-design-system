import type { NovoRole } from '../types'
import { hojeIso } from './datas'

export const LIMITE_TITULO = 60
export const LIMITE_DESCRICAO = 280
export const MIN_DATAS = 2
export const MAX_DATAS = 5
export const MAX_LUGARES = 5

export interface ErrosRole {
  titulo?: string
  descricao?: string
  datas: string[] // erro de cada data, na mesma posição
  lugares: string[]
}

export function validarRole(dados: NovoRole, hoje = new Date()): ErrosRole {
  const erros: ErrosRole = { datas: [], lugares: [] }

  const titulo = dados.titulo.trim()
  if (!titulo) erros.titulo = 'Dá um nome pro rolê.'
  else if (titulo.length > LIMITE_TITULO) erros.titulo = `Use até ${LIMITE_TITULO} caracteres.`

  if (dados.descricao.length > LIMITE_DESCRICAO) {
    erros.descricao = `Use até ${LIMITE_DESCRICAO} caracteres.`
  }

  const jaApareceu = new Set<string>()
  dados.datas.forEach((opcao, i) => {
    const chave = `${opcao.data} ${opcao.hora}`
    if (!opcao.data) erros.datas[i] = 'Escolha uma data.'
    else if (opcao.data < hojeIso(hoje)) erros.datas[i] = 'Essa data já passou.'
    else if (jaApareceu.has(chave)) erros.datas[i] = 'Essa opção está repetida.'
    jaApareceu.add(chave)
  })

  const nomes = new Set<string>()
  dados.lugares.forEach((lugar, i) => {
    const nome = lugar.trim().toLowerCase()
    if (!nome) erros.lugares[i] = 'Preencha o lugar ou remova a opção.'
    else if (nomes.has(nome)) erros.lugares[i] = 'Esse lugar está repetido.'
    nomes.add(nome)
  })

  return erros
}

export function temErros(erros: ErrosRole) {
  return Boolean(
    erros.titulo || erros.descricao || erros.datas.some(Boolean) || erros.lugares.some(Boolean),
  )
}
