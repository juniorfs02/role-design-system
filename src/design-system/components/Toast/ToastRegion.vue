<script setup lang="ts">
import { computed } from 'vue'
import ToastItem from './ToastItem.vue'
import { useToast } from './useToast'

const { visiveis, fechar } = useToast()

// Erros vão numa região "assertive" (interrompe o leitor de tela);
// o resto numa "polite" (espera ele terminar de falar).
const erros = computed(() => visiveis.value.filter((toast) => toast.tipo === 'error'))
const outros = computed(() => visiveis.value.filter((toast) => toast.tipo !== 'error'))
</script>

<template>
  <!-- As regiões existem sempre: o leitor só anuncia o que entra numa região já presente -->
  <div class="toast-region">
    <div role="alert" aria-live="assertive" class="toast-region__list">
      <TransitionGroup name="toast">
        <ToastItem
          v-for="toast in erros"
          :key="toast.id"
          :toast="toast"
          @fechar="fechar(toast.id)"
        />
      </TransitionGroup>
    </div>
    <div role="status" aria-live="polite" class="toast-region__list">
      <TransitionGroup name="toast">
        <ToastItem
          v-for="toast in outros"
          :key="toast.id"
          :toast="toast"
          @fechar="fechar(toast.id)"
        />
      </TransitionGroup>
    </div>
  </div>
</template>

<style scoped>
.toast-region {
  position: fixed;
  right: var(--space-4);
  bottom: var(--space-4);
  left: var(--space-4);
  z-index: var(--z-toast);
  display: grid;
  justify-items: end;
  gap: var(--space-3);
  pointer-events: none;
}

.toast-region__list {
  display: grid;
  gap: var(--space-3);
  width: 100%;
  max-width: 24rem;
}

.toast-region__list:empty {
  display: none;
}

.toast-region__list > * {
  pointer-events: auto;
}

.toast-enter-active,
.toast-leave-active {
  transition:
    opacity var(--duration-base) var(--ease-standard),
    transform var(--duration-base) var(--ease-standard);
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(var(--space-6));
}
</style>
