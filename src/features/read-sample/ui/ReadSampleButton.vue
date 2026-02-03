<template>
  <BaseButton variant="outline" class="read-sample-btn" @click="emit('click')">
    Читать открывок
  </BaseButton>
</template>

<script setup lang="ts">
import BaseButton from '@/shared/component/ui/BaseButton.vue'

const emit = defineEmits<{
  click: []
}>()
</script>

<style scoped lang="scss">
.read-sample-btn {
  padding: 1.2rem 2.4rem;
  transition: background-color 0.2s;
  border: 2px solid;
  border-radius: 0.8rem;
  width: 100%;
}
.read-sample-btn:hover {
  background-color: rgb(26 35 50);
  color: #fff;
}
</style>
