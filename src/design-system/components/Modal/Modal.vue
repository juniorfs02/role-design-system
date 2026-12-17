<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import { X } from '@lucide/vue'

export interface ModalProps {
  title: string
  description?: string
  size?: 'sm' | 'md'
}

withDefaults(defineProps<ModalProps>(), { size: 'md' })
const aberto = defineModel<boolean>('open', { default: false })

const dialog = ref<HTMLDialogElement>()
const id = useId()

// Quem estava com o foco antes de abrir, para devolver quando fechar
let focoAnterior: HTMLElement | null = null

function abrir() {
  focoAnterior = document.activeElement as HTMLElement | null
  // showModal() deixa o resto da página inerte: o foco fica preso no modal
  dialog.value?.showModal()
  document.body.style.overflow = 'hidden'
}

function fechar() {
  if (dialog.value?.open) dialog.value.close()
  document.body.style.overflow = ''
  focoAnterior?.focus()
  focoAnterior = null
}

watch(aberto, (valor) => (valor ? abrir() : fechar()), { flush: 'post' })

onMounted(() => {
  if (aberto.value) abrir()
})

// Esc dispara "cancel". O fechamento passa pelo v-model para o estado não ficar
// dessincronizado com o que aparece na tela.
function aoCancelar(evento: Event) {
  evento.preventDefault()
  aberto.value = false
}

// O dialog ocupa só o tamanho da caixa, então um clique com alvo no próprio
// <dialog> só pode ter sido no fundo escuro (::backdrop)
function aoClicar(evento: MouseEvent) {
  if (evento.target === dialog.value) aberto.value = false
}

onBeforeUnmount(() => {
  if (aberto.value) fechar()
})
</script>

<template>
  <dialog
    ref="dialog"
    class="modal"
    :class="`modal--${size}`"
    :aria-labelledby="`${id}-titulo`"
    :aria-describedby="description ? `${id}-descricao` : undefined"
    @cancel="aoCancelar"
    @click="aoClicar"
  >
    <div v-if="aberto" class="modal__box">
      <header class="modal__header">
        <h2 :id="`${id}-titulo`" class="modal__title">{{ title }}</h2>
        <button type="button" class="modal__close" aria-label="Fechar" @click="aberto = false">
          <X :size="20" :stroke-width="2.5" aria-hidden="true" />
        </button>
      </header>

      <p v-if="description" :id="`${id}-descricao`" class="modal__description">
        {{ description }}
      </p>

      <div class="modal__body">
        <slot />
      </div>

      <footer v-if="$slots.footer" class="modal__footer">
        <slot name="footer" />
      </footer>
    </div>
  </dialog>
</template>

<style scoped>
.modal {
  width: calc(100% - var(--space-8));
  max-height: calc(100% - var(--space-8));
  padding: 0;
  background: var(--color-surface-raised);
  color: var(--color-text);
  border: var(--border-width-thick) solid var(--color-border-strong);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
}

.modal--sm {
  max-width: 26rem;
}

.modal--md {
  max-width: 36rem;
}

.modal::backdrop {
  background: var(--color-overlay);
}

/* Animação de entrada (o @starting-style define de onde ela parte) */
.modal[open] {
  opacity: 1;
  transform: translateY(0);
  transition:
    opacity var(--duration-base) var(--ease-enter),
    transform var(--duration-base) var(--ease-enter);
}

@starting-style {
  .modal[open] {
    opacity: 0;
    transform: translateY(var(--space-4));
  }
}

.modal__box {
  display: grid;
  gap: var(--space-4);
  padding: var(--space-6);
}

.modal__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-4);
}

.modal__title {
  font-size: var(--font-size-2xl);
}

.modal__close {
  display: grid;
  flex-shrink: 0;
  place-items: center;
  width: var(--control-height-sm);
  height: var(--control-height-sm);
  padding: 0;
  background: transparent;
  color: var(--color-text);
  border: var(--border-width-thick) solid transparent;
  border-radius: var(--radius-md);
  cursor: pointer;
}

.modal__close:hover {
  border-color: var(--color-border-strong);
  background: var(--color-surface-muted);
}

.modal__description {
  color: var(--color-text-muted);
}

.modal__footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--space-3);
  padding-top: var(--space-2);
}
</style>
