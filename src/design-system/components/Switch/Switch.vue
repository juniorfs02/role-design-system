<script setup lang="ts">
import { useId } from 'vue'

export interface SwitchProps {
  label: string
  hint?: string
  disabled?: boolean
}

defineOptions({ inheritAttrs: false })
defineProps<SwitchProps>()
const ligado = defineModel<boolean>({ default: false })

const id = useId()
</script>

<template>
  <div class="switch">
    <label class="switch__label">
      <span class="switch__track">
        <!-- checkbox com role="switch": o leitor de tela anuncia "ligado/desligado" -->
        <input
          v-model="ligado"
          v-bind="$attrs"
          type="checkbox"
          role="switch"
          class="switch__input"
          :disabled="disabled"
          :aria-describedby="hint ? `${id}-hint` : undefined"
        />
        <span class="switch__thumb" aria-hidden="true"></span>
      </span>
      {{ label }}
    </label>
    <p v-if="hint" :id="`${id}-hint`" class="switch__hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.switch__label {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  min-height: var(--control-height-sm);
  cursor: pointer;
}

.switch__track {
  display: grid;
  align-items: center;
}

.switch__track > * {
  grid-area: 1 / 1;
}

.switch__input {
  appearance: none;
  width: var(--space-12);
  height: var(--space-6);
  margin: 0;
  background: var(--color-surface-muted);
  border: var(--border-width-thick) solid var(--color-border-strong);
  border-radius: var(--radius-pill);
  cursor: pointer;
  transition: background-color var(--duration-fast) var(--ease-standard);
}

.switch__input:hover:not(:disabled) {
  box-shadow: var(--shadow-sm);
}

.switch__input:checked {
  background: var(--color-primary);
}

.switch__thumb {
  width: var(--space-4);
  height: var(--space-4);
  margin-left: var(--space-1);
  background: var(--color-border-strong);
  border-radius: var(--radius-pill);
  pointer-events: none;
  transition: transform var(--duration-base) var(--ease-standard);
}

.switch__input:checked + .switch__thumb {
  background: var(--color-on-primary);
  transform: translateX(var(--space-6));
}

.switch__input:disabled {
  background: var(--color-surface-muted);
  border-color: var(--color-border);
  cursor: not-allowed;
}

.switch__input:disabled + .switch__thumb {
  background: var(--color-text-disabled);
}

.switch__label:has(:disabled) {
  color: var(--color-text-disabled);
  cursor: not-allowed;
}

.switch__hint {
  margin-left: calc(var(--space-12) + var(--space-3));
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}
</style>
