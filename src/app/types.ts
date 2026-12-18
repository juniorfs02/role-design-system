export interface Participante {
  id: string
  nome: string
}

export interface OpcaoData {
  id: string
  data: string // AAAA-MM-DD
  hora: string // HH:MM ou vazio
  votos: string[] // ids dos participantes
}

export interface OpcaoLugar {
  id: string
  nome: string
  votos: string[]
}

export interface Item {
  id: string
  nome: string
  responsavelId: string | null
}

export interface Role {
  id: string
  titulo: string
  descricao: string
  criadoEm: string
  participantes: Participante[]
  opcoesData: OpcaoData[]
  opcoesLugar: OpcaoLugar[]
  dataEscolhidaId: string | null
  lugarEscolhidoId: string | null
  itens: Item[]
}

// O que o formulário de criar rolê manda para a store
export interface NovoRole {
  titulo: string
  descricao: string
  datas: { data: string; hora: string }[]
  lugares: string[]
}
