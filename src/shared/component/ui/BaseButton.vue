<template>
  <button :type="type" :disabled="disabled" :class="['btn', variantClass, `btn-size--${size}`, {'btn-fullwidth': fullWidth}]">
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type ButtonSize = 'sm' | 'md' | 'lg'

interface Props {
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'secondary' | 'danger' | 'forest' | 'outline' | 'plain'
  disabled?: boolean
  size?: ButtonSize
  fullWidth?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  variant: 'primary',
  type: 'button',
  fullWidth: false,
})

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
  --btn-padding-y: 0.75rem;
  --btn-padding-x: 1.25rem;
  --btn-font-size: 1.6rem;
  --btn-min-height: 40px;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  padding: var(--btn-padding-y) var(--btn-padding-x);
  min-height: var(--btn-min-height);

  font-size: var(--btn-font-size);
  line-height: 1;
  font-weight: 500;

  border-radius: 0.75rem;
  cursor: pointer;
  transition:
    background-color 0.2s,
    box-shadow 0.2s,
    transform 0.1s;
}

/* ========= SIZES ========= */

.btn-size--sm {
  --btn-padding-y: 0.5rem;
  --btn-padding-x: 0.75rem;
  // --btn-font-size: 0.875rem;
  --btn-min-height: 32px;
}

.btn-size--md {
  --btn-padding-y: 0.75rem;
  --btn-padding-x: 1.25rem;
  // --btn-font-size: 1rem;
  --btn-min-height: 40px;
}

.btn-size--lg {
  --btn-padding-y: 1rem;
  --btn-padding-x: 1.75rem;
  --btn-font-size: 2rem;
  --btn-min-height: 48px;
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

.btn-sm {
  --btn-padding-y: 0.5rem;
  --btn-padding-x: 1rem;
}


.btn-fullwidth {
  width: 100%;
}
</style>
