<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import { CircleCheck, Info, TriangleAlert, X } from '@lucide/vue'
import type { Toast } from './useToast'

const props = defineProps<{ toast: Toast }>()
const emit = defineEmits<{ fechar: [] }>()

const icones = { success: CircleCheck, error: TriangleAlert, info: Info }

let timer: ReturnType<typeof setTimeout> | undefined

function iniciarTimer() {
  timer = setTimeout(() => emit('fechar'), props.toast.duracao)
}

// Com o mouse em cima ou com foco, o toast não some (dá tempo de ler/clicar).
// Quando sai, o tempo recomeça do zero.
function pausar() {
  clearTimeout(timer)
}

onMounted(iniciarTimer)
onBeforeUnmount(pausar)
</script>

<template>
  <div
    class="toast"
    :class="`toast--${toast.tipo}`"
    @mouseenter="pausar"
    @mouseleave="iniciarTimer"
    @focusin="pausar"
    @focusout="iniciarTimer"
  >
    <component :is="icones[toast.tipo]" class="toast__icon" :size="20" aria-hidden="true" />
    <p class="toast__message">{{ toast.mensagem }}</p>
    <button
      type="button"
      class="toast__close"
      aria-label="Fechar notificação"
      @click="emit('fechar')"
    >
      <X :size="18" :stroke-width="2.5" aria-hidden="true" />
    </button>
  </div>
</template>

<style scoped>
.toast {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
  width: 100%;
  padding: var(--space-3) var(--space-3) var(--space-3) var(--space-4);
  background: var(--color-surface-raised);
  color: var(--color-text);
  border: var(--border-width-thick) solid var(--color-border-strong);
  border-left-width: var(--space-2);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
}

.toast--success {
  border-left-color: var(--color-success);
}

.toast--error {
  border-left-color: var(--color-danger);
}

.toast--info {
  border-left-color: var(--color-info);
}

.toast__icon {
  flex-shrink: 0;
  margin-top: 2px;
}

.toast--success .toast__icon {
  color: var(--color-success);
}

.toast--error .toast__icon {
  color: var(--color-danger);
}

.toast--info .toast__icon {
  color: var(--color-info);
}

.toast__message {
  flex: 1;
  padding-top: 1px;
  font-weight: var(--font-weight-medium);
}

.toast__close {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: var(--space-6);
  height: var(--space-6);
  padding: 0;
  background: transparent;
  color: inherit;
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
}

.toast__close:hover {
  background: var(--color-surface-muted);
}
</style>
