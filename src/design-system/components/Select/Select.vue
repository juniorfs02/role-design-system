<script setup lang="ts">
import { useId } from 'vue'
import { ChevronDown } from '@lucide/vue'
import FormField from '../FormField/FormField.vue'
import { idsDaDescricao } from '../FormField/idsDaDescricao'

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectProps {
  label: string
  options: SelectOption[]
  placeholder?: string
  hint?: string
  error?: string
  required?: boolean
  disabled?: boolean
  id?: string
}

defineOptions({ inheritAttrs: false })

const props = defineProps<SelectProps>()
const valor = defineModel<string>({ default: '' })

const id = props.id ?? useId()
</script>

<template>
  <FormField :id="id" :label="label" :hint="hint" :error="error" :required="required">
    <div class="select">
      <select
        :id="id"
        v-model="valor"
        v-bind="$attrs"
        class="control select__control"
        :required="required"
        :disabled="disabled"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="idsDaDescricao(id, props)"
      >
        <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
        <option
          v-for="opcao in options"
          :key="opcao.value"
          :value="opcao.value"
          :disabled="opcao.disabled"
        >
          {{ opcao.label }}
        </option>
      </select>
      <ChevronDown class="select__icon" :size="20" aria-hidden="true" />
    </div>
  </FormField>
</template>

<style scoped src="../FormField/field.css"></style>

<style scoped>
.select {
  position: relative;
}

.select__control {
  appearance: none;
  padding-right: var(--space-10);
  cursor: pointer;
}

.select__icon {
  position: absolute;
  top: 50%;
  right: var(--space-3);
  transform: translateY(-50%);
  pointer-events: none;
}

.select__control:disabled + .select__icon {
  color: var(--color-text-disabled);
}
</style>
