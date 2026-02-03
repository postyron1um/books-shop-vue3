<template>
  <div class="custom-select">
    <select class="custom-select__field" v-model="modelValue">
      <option
        v-for="option in options"
        :key="`${option?.value} + ${option.title}`"
        :value="option.value"
        class="custom-select__option"
      >
        {{ option.title }}
      </option>
    </select>
  </div>
</template>

<script setup lang="ts">
interface SelectOption {
  title: string
  value: string | number | boolean | null
}

defineProps<{
  options: SelectOption[]
}>()

const modelValue = defineModel()

</script>

<style scoped lang="scss">
.custom-select {
  position: relative;
  display: inline-block;

  &__field {
    font-size: 1.4rem; 
    padding: 0.8rem 3.2rem 0.8rem 1.2rem;
    border: 0.1rem solid #e2e8f0;
    // border-radius: 0.8rem;
    background-color: #fff;
    color: var(--color-navy);
    cursor: pointer;
    appearance: none;
    outline: none;
    transition: border-color 0.2s;

    &:focus {
      border-color: var(--color-forest);
    }
  }

  &::after {
    content: '▼';
    font-size: 1rem;
    position: absolute;
    right: 1.2rem;
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
    color: var(--color-gray);
  }
}
</style>
