import { createPinia, setActivePinia } from 'pinia'
import { nextTick } from 'vue'
import { EU } from '../data/seed'
import { useRolesStore } from './roles'

describe('store de rolês', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it('começa com os dados de exemplo', () => {
    const store = useRolesStore()
    expect(store.roles.length).toBeGreaterThan(0)
  })

  it('cria um rolê com "Você" como participante e as opções de data', () => {
    const store = useRolesStore()
    const role = store.criar({
      titulo: '  Boliche  ',
      descricao: '',
      datas: [
        { data: '2030-01-10', hora: '' },
        { data: '2030-01-11', hora: '20:00' },
      ],
      lugares: ['Boliche do bairro'],
    })

    expect(store.roles[0]).toBe(role)
    expect(role.titulo).toBe('Boliche')
    expect(role.participantes).toEqual([{ id: EU, nome: 'Você' }])
    expect(role.opcoesData).toHaveLength(2)
    expect(role.opcoesLugar[0].nome).toBe('Boliche do bairro')
  })

  it('liga e desliga o voto', () => {
    const store = useRolesStore()
    const role = store.roles[0]
    const opcao = role.opcoesData[0]

    store.votarData(role.id, opcao.id)
    expect(opcao.votos).toContain(EU)

    store.votarData(role.id, opcao.id)
    expect(opcao.votos).not.toContain(EU)
  })

  it('quem sai do rolê perde os votos e os itens', () => {
    const store = useRolesStore()
    const role = store.buscar('churrasco-do-jao')!

    store.removerParticipante(role.id, 'rafa')

    expect(role.participantes.some((p) => p.id === 'rafa')).toBe(false)
    expect(role.opcoesData.some((o) => o.votos.includes('rafa'))).toBe(false)
    expect(role.itens.find((i) => i.nome === 'Carvão')?.responsavelId).toBeNull()
  })

  it('não deixa remover "Você"', () => {
    const store = useRolesStore()
    const role = store.roles[0]
    store.removerParticipante(role.id, EU)
    expect(role.participantes.some((p) => p.id === EU)).toBe(true)
  })

  it('salva no localStorage e carrega de volta', async () => {
    const store = useRolesStore()
    store.excluir('churrasco-do-jao')
    await nextTick()

    setActivePinia(createPinia())
    const outraStore = useRolesStore()
    expect(outraStore.buscar('churrasco-do-jao')).toBeUndefined()
  })

  it('volta para os exemplos se o localStorage estiver corrompido', () => {
    localStorage.setItem('role:dados', '{quebrado')
    const store = useRolesStore()
    expect(store.buscar('churrasco-do-jao')).toBeDefined()
  })

  it('restaura os exemplos', () => {
    const store = useRolesStore()
    store.excluir('churrasco-do-jao')
    store.restaurarExemplos()
    expect(store.buscar('churrasco-do-jao')).toBeDefined()
  })
})
