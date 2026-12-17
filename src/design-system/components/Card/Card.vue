<script setup lang="ts">
export interface CardProps {
  as?: 'div' | 'article' | 'section' | 'li'
  interactive?: boolean
}

withDefaults(defineProps<CardProps>(), { as: 'div' })
</script>

<template>
  <component :is="as" class="card" :class="{ 'card--interactive': interactive }">
    <header v-if="$slots.header" class="card__header">
      <slot name="header" />
    </header>

    <div class="card__body">
      <slot />
    </div>

    <footer v-if="$slots.footer" class="card__footer">
      <slot name="footer" />
    </footer>
  </component>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  background: var(--color-surface);
  color: var(--color-text);
  border: var(--border-width-thick) solid var(--color-border-strong);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}

.card__header {
  padding: var(--space-5) var(--space-5) 0;
}

.card__body {
  flex: 1;
  padding: var(--space-5);
}

.card__footer {
  padding: var(--space-3) var(--space-5);
  border-top: var(--border-width) solid var(--color-border);
}

/*
 * Card clicável: o link do título (com a classe card__link) cobre o card todo
 * com um ::after. Assim só existe um link no card e o leitor de tela lê só o título.
 */
.card--interactive {
  transition:
    transform var(--duration-fast) var(--ease-standard),
    box-shadow var(--duration-fast) var(--ease-standard);
}

.card--interactive:hover {
  transform: translate(-2px, -2px);
  box-shadow: var(--shadow-lg);
}

.card--interactive:focus-within {
  outline: var(--focus-ring);
  outline-offset: var(--focus-ring-offset);
}

.card :deep(.card__link) {
  color: inherit;
  text-decoration: none;
}

.card :deep(.card__link:focus-visible) {
  outline: none;
}

.card :deep(.card__link)::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: var(--radius-lg);
}

@media (prefers-reduced-motion: reduce) {
  .card--interactive:hover {
    transform: none;
  }
}
</style>
