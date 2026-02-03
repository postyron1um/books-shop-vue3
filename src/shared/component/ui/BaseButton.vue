<template>
  <button
    :type="type"
    :disabled="disabled"
    :class="['btn', variantClass]"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'secondary' | 'danger' | 'forest' | 'outline' | 'plain'
  disabled?: boolean
}

const props = defineProps<Props>()

const variantClass = computed(() => {
  switch (props.variant) {
    case 'secondary':
      return 'btn-secondary'
    case 'danger':
      return 'btn-danger'
    case 'forest':
      return 'btn-forest'
    case 'outline':
      return 'btn-outline'
    case 'plain':
      return 'btn-plain'
    default:
      return 'btn-primary'
  }
})
</script>

<style scoped lang="scss">
.btn {
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}
.btn-primary {
  background-color: #3b82f6;
  color: white;
}
.btn-primary:hover {
  background-color: #2563eb;
}
.btn-secondary {
  background-color: #e5e7eb;
  color: #111827;
}
.btn-secondary:hover {
  background-color: #d1d5db;
}
.btn-danger {
  background-color: #ef4444;
  color: white;
}
.btn-danger:hover {
  background-color: #dc2626;
}
.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-forest {
  background-color: var(--color-forest);
  color: #fff;
  transition: background-color 0.3s;

  &:hover {
    background-color: color-mix(in srgb, var(--color-forest), #3a7041 90%);
  }
}

.btn-outline {
  border: 1px solid;
}

.btn-plain {
}
</style>
