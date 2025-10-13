<template>
  <div class="w-full space-y-2">
    <label
      v-if="label"
      :for="selectId"
      class="block text-sm font-medium text-gray-700"
    >
      {{ label }} <span v-if="required" class="text-red-500">*</span>
    </label>

    <select
      :id="selectId"
      :disabled="disabled"
      :class="[
        'custom-select block w-full rounded-lg border border-gray-300 pl-4 pr-10 py-2.5 text-gray-900 bg-white min-h-[42px]',
        'focus:outline-none focus:border-blue-500',
        'disabled:bg-gray-100 disabled:cursor-not-allowed disabled:text-gray-500',
        'transition-colors duration-200',
        error ? 'border-red-300 focus:border-red-500' : ''
      ]"
      :value="modelValueAsString"
      @change="onChange"
      :aria-required="required"
      :aria-invalid="!!error"
    >
      <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
      <option
        v-for="opt in options"
        :key="String(opt.value)"
        :value="String(opt.value)"
      >
        {{ opt.label }}
      </option>
    </select>

    <p v-if="error" class="text-sm text-red-600">{{ error }}</p>
    <p v-else-if="help" class="text-sm text-gray-500">{{ help }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type Option = { value: string | number; label: string }

const props = withDefaults(
  defineProps<{
    modelValue?: string | number | null
    options?: Option[]
    placeholder?: string
    label?: string
    id?: string
    required?: boolean
    disabled?: boolean
    error?: string
    help?: string
  }>(),
  {
    options: () => [],
    modelValue: null
  }
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number | null): void
}>()

const selectId = computed(
  () => props.id || `select-${Math.random().toString(36).slice(2, 9)}`
)

const modelValueAsString = computed(() => {
  if (props.modelValue === null || props.modelValue === undefined) return ''
  return String(props.modelValue)
})

const onChange = (e: Event) => {
  const val = (e.target as HTMLSelectElement).value
  const num = Number(val)
  const finalVal = !Number.isNaN(num) && String(num) === val ? num : val
  emit('update:modelValue', finalVal)
}
</script>

<style scoped>
select:focus {
  transition: box-shadow 0.15s ease, border-color 0.15s ease;
}

.custom-select {
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23374151' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
  background-size: 1.25em 1.25em;
}

.custom-select:disabled {
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
}
</style>
