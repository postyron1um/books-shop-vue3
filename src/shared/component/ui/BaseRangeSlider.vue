<template>
  <div class="base-range-slider">
    <div class="base-range-slider__track"></div>
    <div class="base-range-slider__progress" :style="progressStyle"></div>

    <input
      type="range"
      :min="min"
      :max="max"
      :value="modelValue[0]"
      @input="onInput($event, 0)"
      class="base-range-slider__input"
    />
    <input
      type="range"
      :min="min"
      :max="max"
      :value="modelValue[1]"
      @input="onInput($event, 1)"
      class="base-range-slider__input"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  modelValue: [number, number]
  min: number
  max: number
}>()

const emit = defineEmits(['update:modelValue'])

// Стили для закрашивания области между двумя ползунками
const progressStyle = computed(() => {
  const left = (props.modelValue[0] / props.max) * 100
  const right = 100 - (props.modelValue[1] / props.max) * 100
  return {
    left: `${left}%`,
    right: `${right}%`,
  }
})

const onInput = (event: Event, index: number) => {
  const val = parseInt((event.target as HTMLInputElement).value)
  const newValue = [...props.modelValue] as [number, number]

  // Логика, чтобы ползунки не пересекались (левый не стал больше правого)
  if (index === 0 && val >= newValue[1]) return
  if (index === 1 && val <= newValue[0]) return

  newValue[index] = val
  emit('update:modelValue', newValue)
}
</script>

<style scoped lang="scss">
.base-range-slider {
  position: relative;
  height: 20px;
  width: 100%;
  display: flex;
  align-items: center;

  &__track {
    position: absolute;
    width: 100%;
    height: 4px;
    background-color: #e2e8f0;
    border-radius: 2px;
  }

  &__progress {
    position: absolute;
    height: 4px;
    background-color: var(--color-forest);
    border-radius: 2px;
  }

  &__input {
    position: absolute;
    width: 100%;
    background: none;
    pointer-events: none; // Клик проходит сквозь трек
    appearance: none;
    margin: 0;

    &::-webkit-slider-thumb {
      height: 18px;
      width: 18px;
      border-radius: 50%;
      background: #fff;
      border: 2px solid var(--color-forest);
      cursor: pointer;
      pointer-events: auto; // А вот сам кружок кликабельный
      appearance: none;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    &::-moz-range-thumb {
      height: 18px;
      width: 18px;
      border-radius: 50%;
      background: #fff;
      border: 2px solid var(--color-forest);
      cursor: pointer;
      pointer-events: auto;
    }
  }
}
</style>
