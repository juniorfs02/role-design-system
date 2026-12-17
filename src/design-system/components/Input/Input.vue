<script setup lang="ts">
import { useId } from 'vue'
import FormField from '../FormField/FormField.vue'
import { idsDaDescricao } from '../FormField/idsDaDescricao'

export interface InputProps {
  label: string
  type?: 'text' | 'email' | 'url' | 'search' | 'tel' | 'date' | 'time'
  hint?: string
  error?: string
  maxlength?: number
  required?: boolean
  disabled?: boolean
  placeholder?: string
  id?: string
}

// Atributos extras (autocomplete, name...) vão para o <input>, não para o wrapper
defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<InputProps>(), { type: 'text' })
const valor = defineModel<string>({ default: '' })

const id = props.id ?? useId()
</script>

<template>
  <FormField
    :id="id"
    :label="label"
    :hint="hint"
    :error="error"
    :required="required"
    :maxlength="maxlength"
    :count="valor.length"
  >
    <input
      :id="id"
      v-model="valor"
      v-bind="$attrs"
      class="control"
      :type="type"
      :maxlength="maxlength"
      :required="required"
      :disabled="disabled"
      :placeholder="placeholder"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="idsDaDescricao(id, props)"
    />
  </FormField>
</template>

<style scoped src="../FormField/field.css"></style>
