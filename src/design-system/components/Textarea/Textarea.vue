<script setup lang="ts">
import { useId } from 'vue'
import FormField from '../FormField/FormField.vue'
import { idsDaDescricao } from '../FormField/idsDaDescricao'

export interface TextareaProps {
  label: string
  hint?: string
  error?: string
  maxlength?: number
  rows?: number
  required?: boolean
  disabled?: boolean
  placeholder?: string
  id?: string
}

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<TextareaProps>(), { rows: 4 })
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
    <textarea
      :id="id"
      v-model="valor"
      v-bind="$attrs"
      class="control textarea"
      :rows="rows"
      :maxlength="maxlength"
      :required="required"
      :disabled="disabled"
      :placeholder="placeholder"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="idsDaDescricao(id, props)"
    ></textarea>
  </FormField>
</template>

<style scoped src="../FormField/field.css"></style>

<style scoped>
.textarea {
  resize: vertical;
  line-height: var(--line-height-normal);
}
</style>
