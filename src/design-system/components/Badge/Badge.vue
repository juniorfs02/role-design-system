<script setup lang="ts">
import type { Component } from 'vue'

export interface BadgeProps {
  variant?: 'neutral' | 'primary' | 'accent' | 'success' | 'warning' | 'danger' | 'info'
  icon?: Component
}

withDefaults(defineProps<BadgeProps>(), { variant: 'neutral', icon: undefined })
</script>

<template>
  <span class="badge" :class="`badge--${variant}`">
    <component :is="icon" v-if="icon" :size="14" aria-hidden="true" />
    <slot />
  </span>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: var(--space-1) var(--space-2);
  border: var(--border-width) solid currentColor;
  border-radius: var(--radius-sm);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-bold);
  line-height: 1;
  white-space: nowrap;
}

.badge--neutral {
  background: var(--color-surface-muted);
  color: var(--color-text);
}

.badge--primary {
  background: var(--color-primary-subtle);
  color: var(--color-on-primary-subtle);
}

.badge--accent {
  background: var(--color-accent-subtle);
  color: var(--color-on-accent-subtle);
}

.badge--success {
  background: var(--color-success-subtle);
  color: var(--color-on-success-subtle);
}

.badge--warning {
  background: var(--color-warning-subtle);
  color: var(--color-on-warning-subtle);
}

.badge--danger {
  background: var(--color-danger-subtle);
  color: var(--color-on-danger-subtle);
}

.badge--info {
  background: var(--color-info-subtle);
  color: var(--color-on-info-subtle);
}
</style>
