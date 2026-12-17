<script setup lang="ts">
import { useId } from 'vue'

export interface RadioOption {
  value: string
  label: string
  disabled?: boolean
}

export interface RadioGroupProps {
  label: string
  options: RadioOption[]
  hint?: string
  error?: string
  disabled?: boolean
}

defineProps<RadioGroupProps>()
const valor = defineModel<string>({ default: '' })

// Mesmo name para todos: assim o navegador cuida das setas do teclado
const nome = useId()
</script>

<template>
  <fieldset
    class="radio-group"
    :disabled="disabled"
    :aria-describedby="hint || error ? `${nome}-descricao` : undefined"
    :aria-invalid="error ? true : undefined"
  >
    <legend class="radio-group__legend">{{ label }}</legend>

    <label v-for="opcao in options" :key="opcao.value" class="radio">
      <input
        v-model="valor"
        type="radio"
        class="radio__input"
        :name="nome"
        :value="opcao.value"
        :disabled="opcao.disabled"
      />
      {{ opcao.label }}
    </label>

    <p v-if="hint || error" :id="`${nome}-descricao`" class="radio-group__descricao">
      <span v-if="hint">{{ hint }}</span>
      <strong v-if="error" class="radio-group__error">{{ error }}</strong>
    </p>
  </fieldset>
</template>

<style scoped>
.radio-group {
  display: grid;
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  border: none;
}

.radio-group__legend {
  margin-bottom: var(--space-2);
  padding: 0;
  font-weight: var(--font-weight-bold);
}

.radio {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  min-height: var(--control-height-sm);
  cursor: pointer;
}

.radio__input {
  appearance: none;
  flex-shrink: 0;
  width: var(--space-6);
  height: var(--space-6);
  margin: 0;
  background: var(--color-surface);
  border: var(--border-width-thick) solid var(--color-border-strong);
  border-radius: var(--radius-pill);
  cursor: pointer;
  transition: box-shadow var(--duration-fast) var(--ease-standard);
}

.radio__input:hover:not(:disabled) {
  box-shadow: var(--shadow-sm);
}

/* Bolinha de dentro: um anel da cor do fundo por cima do amarelo */
.radio__input:checked {
  background: var(--color-primary);
  box-shadow: inset 0 0 0 4px var(--color-surface);
}

.radio__input:disabled {
  background: var(--color-surface-muted);
  border-color: var(--color-border);
  cursor: not-allowed;
}

.radio__input:checked:disabled {
  background: var(--color-text-disabled);
  box-shadow: inset 0 0 0 4px var(--color-surface-muted);
}

.radio:has(:disabled) {
  color: var(--color-text-disabled);
  cursor: not-allowed;
}

.radio-group__descricao {
  display: grid;
  gap: var(--space-1);
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

.radio-group__error {
  color: var(--color-danger);
}
</style>
