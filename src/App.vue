<template>
  <main class="placeholder">
    <h1 class="placeholder__title">Rolê</h1>
    <p class="placeholder__text">Design system em construção. O app chega na fase 5.</p>
  </main>
</template>

<style scoped>
.placeholder {
  display: grid;
  gap: var(--space-3);
  max-width: var(--content-width-narrow);
  margin: 0 auto;
  padding: var(--space-16) var(--space-6);
}

.placeholder__title {
  font-size: var(--font-size-4xl);
  font-weight: var(--font-weight-black);
  color: var(--color-primary);
}

.placeholder__text {
  color: var(--color-text-muted);
}
</style>
