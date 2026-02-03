<template>
  <div class="base-counter" :class="[`base-counter--${size}`]">
    <button type="button" @click="decrementCounter" :disabled="model <= min">
      <Minus class="counter-icon" />
    </button>

    <input
      type="text"
      inputmode="numeric"
      :value="model"
      class="base-counter__input"
      @input="handleInput"
      @blur="validateOnBlur"
    />

    <button type="button" @click="increaseCounter" :disabled="model >= max">
      <Plus class="counter-icon" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { Minus, Plus } from 'lucide-vue-next'

const model = defineModel<number>({ default: 1 })

interface IProps {
  min?: number
  max?: number
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

const props = withDefaults(defineProps<IProps>(), {
  min: 1,
  max: 10000,
  size: 'sm',
})

const applyValue = (val: number) => {
  let newValue = val
  if (newValue > props.max) newValue = props.max
  if (newValue < props.min) newValue = props.min
  model.value = newValue
}

const handleInput = (e: Event) => {
  const target = e.target as HTMLInputElement
  const cleanValue = target.value.replace(/\D/g, '')

  if (cleanValue === '') {
    model.value = props.min
    return
  }

  const num = parseInt(cleanValue)
  applyValue(num)

  target.value = String(model.value)
}

const validateOnBlur = () => {
  if (model.value === undefined || model.value === null || model.value < props.min) {
    model.value = props.min
  }
}

const increaseCounter = () => {
  if (model.value < props.max) model.value++
}
const decrementCounter = () => {
  if (model.value > props.min) model.value--
}
</script>
>

<style scoped lang="scss">
.base-counter {
  display: inline-flex;
  align-items: stretch;
  border: 1px solid var(--color-neutral-200);
  border-radius: 8px;
  background-color: #fff;
  overflow: hidden;
  transition: border-color 0.2s;

  &:focus-within {
    border-color: var(--color-primary);
  }

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    background: none;
    border: none;
    cursor: pointer;
    color: var(--color-navy);
    padding: 0;
    transition: all 0.2s ease;

    flex-shrink: 0;

    &:hover:not(:disabled) {
      background-color: var(--color-neutral-100);
      color: var(--color-primary);
    }

    &:active:not(:disabled) {
      background-color: var(--color-neutral-200);
      transform: scale(0.95);
    }

    &:disabled {
      opacity: 0.3;
      cursor: not-allowed;
    }
  }

  &__input {
    width: 100%;
    border: none;
    outline: none;
    text-align: center;
    background-color: transparent;
    font-weight: 700;
    font-family: inherit;
    color: var(--color-navy);
    padding: 0;

    /* Убираем стрелки */
    &::-webkit-inner-spin-button,
    &::-webkit-outer-spin-button {
      appearance: none;
      margin: 0;
    }
  }

  .counter-icon {
    width: 1.2em;
    height: 1.2em;
    stroke-width: 2.5px;
  }

  &--sm {
    height: 32px;
    button {
      width: 32px;
      font-size: 14px;
    }
    .base-counter__input {
      width: 32px;
      font-size: 14px;
    }
  }

  &--md {
    height: 44px;
    button {
      width: 44px;
      font-size: 18px;
    }
    .base-counter__input {
      width: 48px;
      font-size: 16px;
    }
  }

  &--lg {
    height: 56px;
    button {
      width: 56px;
      font-size: 22px;
    }
    .base-counter__input {
      width: 64px;
      font-size: 20px;
    }
  }

  &--xl {
    height: 68px;
    button {
      width: 68px;
      font-size: 26px;
    }
    .base-counter__input {
      width: 80px;
      font-size: 24px;
    }
  }
}
</style>
