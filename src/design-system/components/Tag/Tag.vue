<script setup lang="ts">
import { X } from '@lucide/vue'

export interface TagProps {
  label: string
  removable?: boolean
  disabled?: boolean
}

defineProps<TagProps>()
defineEmits<{ remove: [] }>()
</script>

<template>
  <span class="tag" :class="{ 'tag--disabled': disabled }">
    {{ label }}
    <button
      v-if="removable"
      type="button"
      class="tag__remove"
      :aria-label="`Remover ${label}`"
      :disabled="disabled"
      @click="$emit('remove')"
    >
      <X :size="14" :stroke-width="3" aria-hidden="true" />
    </button>
  </span>
</template>

<style scoped>
.tag {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  min-height: var(--control-height-sm);
  padding: 0 var(--space-3);
  background: var(--color-surface);
  color: var(--color-text);
  border: var(--border-width-thick) solid var(--color-border-strong);
  border-radius: var(--radius-pill);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
}

/* Quando tem o botão de remover, o espaço da direita fica por conta dele */
.tag:has(.tag__remove) {
  padding-right: var(--space-1);
}

.tag__remove {
  display: inline-grid;
  place-items: center;
  width: var(--space-6);
  height: var(--space-6);
  padding: 0;
  background: transparent;
  color: inherit;
  border: none;
  border-radius: var(--radius-pill);
  cursor: pointer;
}

.tag__remove:hover:not(:disabled) {
  background: var(--color-primary);
  color: var(--color-on-primary);
}

/* O nome continua legível: só o botão de remover fica inativo */
.tag--disabled {
  color: var(--color-text-muted);
  border-color: var(--color-border);
}

.tag__remove:disabled {
  cursor: not-allowed;
}
</style>
