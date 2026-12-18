// Datas ficam salvas como "AAAA-MM-DD" (sem fuso) para não mudar de dia sem querer

export function hojeIso(hoje = new Date()) {
  const ano = hoje.getFullYear()
  const mes = String(hoje.getMonth() + 1).padStart(2, '0')
  const dia = String(hoje.getDate()).padStart(2, '0')
  return `${ano}-${mes}-${dia}`
}

export function diasAPartirDeHoje(dias: number, hoje = new Date()) {
  const data = new Date(hoje)
  data.setDate(data.getDate() + dias)
  return hojeIso(data)
}

function paraDate(iso: string) {
  const [ano, mes, dia] = iso.split('-').map(Number)
  return new Date(ano, mes - 1, dia)
}

// "sáb., 20 de dez."
export function formatarData(iso: string) {
  return paraDate(iso).toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
}

// Partes separadas para o "carimbo" do card: { dia: '20', mes: 'dez', semana: 'sáb' }
export function partesDaData(iso: string) {
  const data = paraDate(iso)
  const tirarPonto = (texto: string) => texto.replace('.', '')
  return {
    dia: String(data.getDate()),
    mes: tirarPonto(data.toLocaleDateString('pt-BR', { month: 'short' })),
    semana: tirarPonto(data.toLocaleDateString('pt-BR', { weekday: 'short' })),
  }
}

export function formatarDataEHora(iso: string, hora: string) {
  return hora ? `${formatarData(iso)} às ${hora}` : formatarData(iso)
}
