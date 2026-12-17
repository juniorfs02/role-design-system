<script setup lang="ts">
import { AlertCircle } from '@lucide/vue'

// Label, ajuda, erro e contador em volta de um campo (Input, Textarea, Select).
// O campo em si vem pelo slot e deve usar idsDaDescricao() no aria-describedby.
defineProps<{
  id: string
  label: string
  hint?: string
  error?: string
  required?: boolean
  count?: number
  maxlength?: number
}>()
</script>

<template>
  <div class="field">
    <label :for="id" class="field__label">
      {{ label }}
      <span v-if="required" class="field__required" aria-hidden="true">*</span>
    </label>

    <slot />

    <p v-if="hint" :id="`${id}-hint`" class="field__hint">{{ hint }}</p>

    <div v-if="error || maxlength" class="field__footer">
      <p v-if="error" :id="`${id}-error`" class="field__error">
        <AlertCircle :size="16" aria-hidden="true" />
        {{ error }}
      </p>
      <p
        v-if="maxlength"
        :id="`${id}-count`"
        class="field__count"
        :class="{ 'field__count--limit': (count ?? 0) >= maxlength }"
      >
        {{ count ?? 0 }}/{{ maxlength }}
      </p>
    </div>
  </div>
</template>

<style scoped>
.field {
  display: grid;
  gap: var(--space-2);
}

.field__label {
  font-weight: var(--font-weight-bold);
}

.field__required {
  margin-left: var(--space-1);
  color: var(--color-danger);
}

.field__hint {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

.field__footer {
  display: flex;
  align-items: flex-start;
  gap: var(--space-3);
}

.field__error {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-bold);
  color: var(--color-danger);
}

.field__count {
  margin-left: auto;
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  font-variant-numeric: tabular-nums;
}

.field__count--limit {
  color: var(--color-danger);
  font-weight: var(--font-weight-bold);
}
</style>
