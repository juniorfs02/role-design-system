import type { NovoRole } from '../types'
import { temErros, validarRole } from './validarRole'

const hoje = new Date(2026, 11, 17)

function roleValido(): NovoRole {
  return {
    titulo: 'Churrasco',
    descricao: '',
    datas: [
      { data: '2026-12-20', hora: '13:00' },
      { data: '2026-12-21', hora: '' },
    ],
    lugares: [],
  }
}

describe('validarRole', () => {
  it('aceita um rolê preenchido certo', () => {
    expect(temErros(validarRole(roleValido(), hoje))).toBe(false)
  })

  it('pede o título', () => {
    const erros = validarRole({ ...roleValido(), titulo: '   ' }, hoje)
    expect(erros.titulo).toBe('Dá um nome pro rolê.')
  })

  it('marca data vazia, data no passado e data repetida', () => {
    const dados = roleValido()
    dados.datas = [
      { data: '', hora: '' },
      { data: '2026-12-10', hora: '' },
      { data: '2026-12-20', hora: '13:00' },
      { data: '2026-12-20', hora: '13:00' },
    ]
    const erros = validarRole(dados, hoje)

    expect(erros.datas).toEqual([
      'Escolha uma data.',
      'Essa data já passou.',
      undefined,
      'Essa opção está repetida.',
    ])
  })

  it('aceita o mesmo dia em horários diferentes', () => {
    const dados = roleValido()
    dados.datas = [
      { data: '2026-12-20', hora: '13:00' },
      { data: '2026-12-20', hora: '19:00' },
    ]
    expect(temErros(validarRole(dados, hoje))).toBe(false)
  })

  it('marca lugar vazio e lugar repetido, sem ligar para maiúsculas', () => {
    const erros = validarRole(
      { ...roleValido(), lugares: ['Casa da Bia', '', 'casa da bia'] },
      hoje,
    )
    expect(erros.lugares).toEqual([
      undefined,
      'Preencha o lugar ou remova a opção.',
      'Esse lugar está repetido.',
    ])
  })
})
