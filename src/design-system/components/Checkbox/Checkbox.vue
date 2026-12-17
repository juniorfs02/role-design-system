<script setup lang="ts">
import { useId } from 'vue'
import { Check } from '@lucide/vue'

export interface CheckboxProps {
  label: string
  hint?: string
  disabled?: boolean
}

defineOptions({ inheritAttrs: false })
defineProps<CheckboxProps>()
const marcado = defineModel<boolean>({ default: false })

const id = useId()
</script>

<template>
  <div class="checkbox">
    <label class="checkbox__label">
      <span class="checkbox__box">
        <input
          v-model="marcado"
          v-bind="$attrs"
          type="checkbox"
          class="checkbox__input"
          :disabled="disabled"
          :aria-describedby="hint ? `${id}-hint` : undefined"
        />
        <Check class="checkbox__icon" :size="16" :stroke-width="3.5" aria-hidden="true" />
      </span>
      {{ label }}
    </label>
    <p v-if="hint" :id="`${id}-hint`" class="checkbox__hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.checkbox__label {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  min-height: var(--control-height-sm);
  cursor: pointer;
}

/* O input e o ícone ficam empilhados na mesma célula do grid */
.checkbox__box {
  display: grid;
  place-items: center;
}

.checkbox__box > * {
  grid-area: 1 / 1;
}

.checkbox__input {
  appearance: none;
  width: var(--space-6);
  height: var(--space-6);
  margin: 0;
  background: var(--color-surface);
  border: var(--border-width-thick) solid var(--color-border-strong);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: background-color var(--duration-fast) var(--ease-standard);
}

.checkbox__input:hover:not(:disabled) {
  box-shadow: var(--shadow-sm);
}

.checkbox__input:checked {
  background: var(--color-primary);
}

.checkbox__icon {
  color: var(--color-on-primary);
  opacity: 0;
  pointer-events: none;
}

.checkbox__input:checked + .checkbox__icon {
  opacity: 1;
}

.checkbox__input:disabled {
  background: var(--color-surface-muted);
  border-color: var(--color-border);
  cursor: not-allowed;
}

.checkbox__input:disabled + .checkbox__icon {
  color: var(--color-text-disabled);
}

.checkbox__label:has(:disabled) {
  color: var(--color-text-disabled);
  cursor: not-allowed;
}

.checkbox__hint {
  margin-left: calc(var(--space-6) + var(--space-3));
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}
</style>
