import { criarSeed } from '../data/seed'
import { statusDoRole } from './status'

const hoje = new Date(2026, 11, 17)

describe('statusDoRole', () => {
  const [churrasco, cinema, , pizza] = criarSeed(hoje)

  it('fica em votação enquanto não tem data escolhida', () => {
    expect(statusDoRole(churrasco, hoje)).toBe('votacao')
  })

  it('fica confirmado quando a data escolhida é hoje ou depois', () => {
    expect(statusDoRole(cinema, hoje)).toBe('confirmado')
  })

  it('vira "já rolou" quando a data escolhida passou', () => {
    expect(statusDoRole(pizza, hoje)).toBe('realizado')
  })
})
