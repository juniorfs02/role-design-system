import { rgbToHex } from './readTokens'

describe('rgbToHex', () => {
  it('converte rgb opaco em hexadecimal', () => {
    expect(rgbToHex('rgb(181, 67, 15)')).toBe('#b5430f')
    expect(rgbToHex('rgb(255 255 255)')).toBe('#ffffff')
  })

  it('mantém cores com transparência como vieram', () => {
    expect(rgbToHex('rgba(0, 0, 0, 0.5)')).toBe('rgba(0, 0, 0, 0.5)')
  })
})
