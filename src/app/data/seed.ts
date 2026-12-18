import type { Role } from '../types'
import { diasAPartirDeHoje } from '../utils/datas'

export const EU = 'eu'

// Dados fictícios para a demo. As datas são relativas a hoje,
// assim os rolês de exemplo nunca ficam todos "no passado".
export function criarSeed(hoje = new Date()): Role[] {
  const dia = (n: number) => diasAPartirDeHoje(n, hoje)

  return [
    {
      id: 'churrasco-do-jao',
      titulo: 'Churrasco do Jão',
      descricao:
        'Aniversário do Jão na casa dele. Cada um leva uma coisa, a carne é por conta dele.',
      criadoEm: dia(-3),
      participantes: [
        { id: EU, nome: 'Você' },
        { id: 'jao', nome: 'Jão' },
        { id: 'bia', nome: 'Bia' },
        { id: 'rafa', nome: 'Rafa' },
        { id: 'duda', nome: 'Duda' },
      ],
      opcoesData: [
        { id: 'd1', data: dia(9), hora: '13:00', votos: ['jao', 'bia', 'duda'] },
        { id: 'd2', data: dia(10), hora: '13:00', votos: ['jao', 'rafa'] },
        { id: 'd3', data: dia(16), hora: '12:00', votos: ['bia'] },
      ],
      opcoesLugar: [],
      dataEscolhidaId: null,
      lugarEscolhidoId: null,
      itens: [
        { id: 'i1', nome: 'Carvão', responsavelId: 'rafa' },
        { id: 'i2', nome: 'Gelo', responsavelId: null },
        { id: 'i3', nome: 'Farofa', responsavelId: 'bia' },
        { id: 'i4', nome: 'Refrigerante', responsavelId: null },
        { id: 'i5', nome: 'Pão de alho', responsavelId: null },
      ],
    },
    {
      id: 'cinema',
      titulo: 'Cinema com a galera',
      descricao: 'Sessão da tarde e depois um lanche.',
      criadoEm: dia(-5),
      participantes: [
        { id: EU, nome: 'Você' },
        { id: 'lu', nome: 'Lu' },
        { id: 'caio', nome: 'Caio' },
      ],
      opcoesData: [
        { id: 'd1', data: dia(4), hora: '15:30', votos: [EU, 'lu', 'caio'] },
        { id: 'd2', data: dia(11), hora: '15:30', votos: ['lu'] },
      ],
      opcoesLugar: [
        { id: 'l1', nome: 'Shopping Internacional', votos: [EU, 'caio'] },
        { id: 'l2', nome: 'Cine do centro', votos: ['lu'] },
      ],
      dataEscolhidaId: 'd1',
      lugarEscolhidoId: 'l1',
      itens: [{ id: 'i1', nome: 'Comprar os ingressos', responsavelId: 'lu' }],
    },
    {
      id: 'praia-fim-de-semana',
      titulo: 'Praia no fim de semana',
      descricao: 'Viagem curta, ida no sábado cedo e volta no domingo. Falta decidir a praia.',
      criadoEm: dia(-1),
      participantes: [
        { id: EU, nome: 'Você' },
        { id: 'bia', nome: 'Bia' },
        { id: 'nina', nome: 'Nina' },
        { id: 'teo', nome: 'Téo' },
      ],
      opcoesData: [
        { id: 'd1', data: dia(23), hora: '06:00', votos: ['nina'] },
        { id: 'd2', data: dia(30), hora: '06:00', votos: ['bia', 'teo'] },
      ],
      opcoesLugar: [
        { id: 'l1', nome: 'Ubatuba', votos: ['bia', 'nina'] },
        { id: 'l2', nome: 'Caraguatatuba', votos: ['teo'] },
        { id: 'l3', nome: 'Ilhabela', votos: [] },
      ],
      dataEscolhidaId: null,
      lugarEscolhidoId: null,
      itens: [
        { id: 'i1', nome: 'Carro', responsavelId: 'teo' },
        { id: 'i2', nome: 'Guarda-sol', responsavelId: null },
        { id: 'i3', nome: 'Caixa de som', responsavelId: null },
      ],
    },
    {
      id: 'pizza-da-bia',
      titulo: 'Pizza na casa da Bia',
      descricao: 'Noite de jogos de tabuleiro.',
      criadoEm: dia(-20),
      participantes: [
        { id: EU, nome: 'Você' },
        { id: 'bia', nome: 'Bia' },
        { id: 'rafa', nome: 'Rafa' },
      ],
      opcoesData: [
        { id: 'd1', data: dia(-6), hora: '20:00', votos: [EU, 'bia', 'rafa'] },
        { id: 'd2', data: dia(-5), hora: '20:00', votos: ['bia'] },
      ],
      opcoesLugar: [],
      dataEscolhidaId: 'd1',
      lugarEscolhidoId: null,
      itens: [
        { id: 'i1', nome: 'Jogos', responsavelId: 'bia' },
        { id: 'i2', nome: 'Refrigerante', responsavelId: EU },
      ],
    },
  ]
}
