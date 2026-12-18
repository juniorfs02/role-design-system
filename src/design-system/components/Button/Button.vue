<script setup lang="ts">
import { computed, useSlots, type Component } from 'vue'
import { LoaderCircle } from '@lucide/vue'

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit' | 'reset'
  icon?: Component
  loading?: boolean
  disabled?: boolean
  // Para usar o visual de botão num link: as="a" ou :as="RouterLink"
  as?: string | Component
}

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  icon: undefined,
  as: 'button',
})

const slots = useSlots()

// Botão só com ícone precisa de aria-label (passado como atributo normal)
const somenteIcone = computed(() => !slots.default)
const tamanhoIcone = computed(() => ({ sm: 16, md: 18, lg: 20 })[props.size])

// type e disabled só existem em <button>
const ehBotao = computed(() => props.as === 'button')
</script>

<template>
  <component
    :is="as"
    :type="ehBotao ? type : undefined"
    class="button"
    :class="[`button--${variant}`, `button--${size}`, { 'button--icon-only': somenteIcone }]"
    :disabled="ehBotao ? disabled || loading : undefined"
    :aria-busy="loading || undefined"
  >
    <LoaderCircle v-if="loading" class="button__spinner" :size="tamanhoIcone" aria-hidden="true" />
    <component :is="icon" v-else-if="icon" :size="tamanhoIcone" aria-hidden="true" />
    <span v-if="!somenteIcone"><slot /></span>
  </component>
</template>

<style scoped>
.button {
  display: inline-flex;
  text-decoration: none;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  height: var(--control-height-md);
  padding: 0 var(--space-5);
  border: var(--border-width-thick) solid var(--color-border-strong);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  font-family: var(--font-body);
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-bold);
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color var(--duration-fast) var(--ease-standard),
    transform var(--duration-instant) var(--ease-standard),
    box-shadow var(--duration-instant) var(--ease-standard);
}

/* Efeito de "apertar" o cartaz: o botão desce e a sombra some */
.button:active:not(:disabled) {
  transform: translate(2px, 2px);
  box-shadow: none;
}

.button--sm {
  height: var(--control-height-sm);
  padding: 0 var(--space-3);
  font-size: var(--font-size-sm);
}

.button--lg {
  height: var(--control-height-lg);
  padding: 0 var(--space-6);
  font-size: var(--font-size-lg);
}

.button--icon-only {
  padding: 0;
  aspect-ratio: 1;
}

.button--primary {
  background: var(--color-primary);
  color: var(--color-on-primary);
}

.button--primary:hover:not(:disabled) {
  background: var(--color-primary-hover);
}

.button--primary:active:not(:disabled) {
  background: var(--color-primary-active);
}

.button--secondary {
  background: var(--color-surface);
  color: var(--color-text);
}

.button--secondary:hover:not(:disabled) {
  background: var(--color-surface-muted);
}

.button--ghost {
  background: transparent;
  color: var(--color-text);
  border-color: transparent;
  box-shadow: none;
}

.button--ghost:hover:not(:disabled) {
  background: var(--color-surface-muted);
}

.button--danger {
  background: var(--color-danger);
  color: var(--color-on-danger);
}

.button--danger:hover:not(:disabled) {
  background: var(--color-danger-hover);
}

/* Carregando também desabilita o botão, mas mantém a cor da variante */
.button:disabled:not([aria-busy='true']) {
  background: var(--color-surface-muted);
  color: var(--color-text-disabled);
  border-color: var(--color-border);
  box-shadow: none;
  cursor: not-allowed;
}

.button--ghost:disabled:not([aria-busy='true']) {
  background: transparent;
  border-color: transparent;
}

.button[aria-busy='true'] {
  cursor: progress;
}

.button__spinner {
  animation: girar 0.8s linear infinite;
}

@keyframes girar {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .button__spinner {
    animation-duration: 2.4s;
  }
}
</style>
