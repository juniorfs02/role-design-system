import { computed, ref } from 'vue'

export type TipoToast = 'success' | 'error' | 'info'

export interface Toast {
  id: number
  mensagem: string
  tipo: TipoToast
  duracao: number
}

// Mais que isso fica esperando na fila até algum fechar
export const MAX_VISIVEIS = 3

const DURACAO_PADRAO: Record<TipoToast, number> = {
  success: 4000,
  info: 5000,
  error: 8000, // erro fica mais tempo para dar tempo de ler
}

// Estado fora da função: todos os componentes que chamam useToast() veem a mesma fila
const fila = ref<Toast[]>([])
let proximoId = 1

export function useToast() {
  function mostrar(mensagem: string, tipo: TipoToast = 'info', duracao = DURACAO_PADRAO[tipo]) {
    const id = proximoId++
    fila.value.push({ id, mensagem, tipo, duracao })
    return id
  }

  function fechar(id: number) {
    fila.value = fila.value.filter((toast) => toast.id !== id)
  }

  function limpar() {
    fila.value = []
  }

  return {
    visiveis: computed(() => fila.value.slice(0, MAX_VISIVEIS)),
    mostrar,
    sucesso: (mensagem: string) => mostrar(mensagem, 'success'),
    erro: (mensagem: string) => mostrar(mensagem, 'error'),
    info: (mensagem: string) => mostrar(mensagem, 'info'),
    fechar,
    limpar,
  }
}
