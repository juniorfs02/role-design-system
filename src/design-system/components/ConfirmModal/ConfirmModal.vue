<script setup lang="ts">
import Modal from '../Modal/Modal.vue'
import Button from '../Button/Button.vue'

export interface ConfirmModalProps {
  title: string
  message: string
  confirmLabel?: string
  cancelLabel?: string
  danger?: boolean
  loading?: boolean
}

withDefaults(defineProps<ConfirmModalProps>(), {
  confirmLabel: 'Confirmar',
  cancelLabel: 'Cancelar',
})
const aberto = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ confirm: [] }>()
</script>

<template>
  <Modal v-model:open="aberto" :title="title" :description="message" size="sm">
    <template #footer>
      <!-- O foco começa no "Cancelar", a opção segura -->
      <Button variant="secondary" autofocus @click="aberto = false">{{ cancelLabel }}</Button>
      <Button :variant="danger ? 'danger' : 'primary'" :loading="loading" @click="emit('confirm')">
        {{ confirmLabel }}
      </Button>
    </template>
  </Modal>
</template>
