<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Button } from '@/design-system'
</script>

<template>
  <div class="nao-encontrado">
    <h1 tabindex="-1">Esse rolê não existe</h1>
    <p>Pode ter sido excluído ou o link está errado.</p>
    <Button :as="RouterLink" to="/" variant="secondary">Voltar para o início</Button>
  </div>
</template>

<style scoped>
.nao-encontrado {
  display: grid;
  justify-items: start;
  gap: var(--space-4);
}

.nao-encontrado h1 {
  font-size: var(--font-size-4xl);
}
</style>
