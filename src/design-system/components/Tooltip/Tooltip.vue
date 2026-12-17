<script setup lang="ts">
import { onBeforeUnmount, ref, useId } from 'vue'

export interface TooltipProps {
  text: string
  placement?: 'top' | 'bottom'
}

withDefaults(defineProps<TooltipProps>(), { placement: 'top' })

const id = useId()
const visivel = ref(false)

function mostrar() {
  visivel.value = true
  document.addEventListener('keydown', fecharComEsc)
}

function esconder() {
  visivel.value = false
  document.removeEventListener('keydown', fecharComEsc)
}

// Esc fecha o tooltip sem tirar o foco nem mover o mouse (WCAG 1.4.13)
function fecharComEsc(evento: KeyboardEvent) {
  if (evento.key === 'Escape') esconder()
}

onBeforeUnmount(esconder)
</script>

<template>
  <!--
    O gatilho vem pelo slot e recebe o id pelo slot prop:
    <Tooltip text="..." v-slot="{ describedby }"><Button :aria-describedby="describedby" /></Tooltip>
  -->
  <span
    class="tooltip"
    @mouseenter="mostrar"
    @mouseleave="esconder"
    @focusin="mostrar"
    @focusout="esconder"
  >
    <slot :describedby="id" />

    <Transition name="tooltip">
      <span
        v-show="visivel"
        :id="id"
        role="tooltip"
        class="tooltip__bubble"
        :class="`tooltip__bubble--${placement}`"
      >
        {{ text }}
      </span>
    </Transition>
  </span>
</template>

<style scoped>
.tooltip {
  position: relative;
  display: inline-flex;
}

.tooltip__bubble {
  position: absolute;
  left: 50%;
  z-index: var(--z-tooltip);
  width: max-content;
  max-width: 16rem;
  padding: var(--space-2) var(--space-3);
  background: var(--color-text);
  color: var(--color-bg);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  line-height: var(--line-height-snug);
  text-align: center;
  transform: translateX(-50%);
}

.tooltip__bubble--top {
  bottom: 100%;
  margin-bottom: var(--space-2);
}

.tooltip__bubble--bottom {
  top: 100%;
  margin-top: var(--space-2);
}

/* Cobre o espaço entre o gatilho e o balão, para o mouse ir até ele sem fechar */
.tooltip__bubble::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: var(--space-2);
}

.tooltip__bubble--top::before {
  top: 100%;
}

.tooltip__bubble--bottom::before {
  bottom: 100%;
}

.tooltip-enter-active,
.tooltip-leave-active {
  transition: opacity var(--duration-fast) var(--ease-standard);
}

.tooltip-enter-from,
.tooltip-leave-to {
  opacity: 0;
}
</style>
