<template>
  <div class="book-image">
    <img :src="cover" alt="" />
  </div>
</template>

<script setup lang="ts">
interface IProps {
  cover: string
}

defineProps<IProps>()
</script>

<style scoped lang="scss">
.book-image img {
  object-fit: cover;
  width: 100%;
  height: 100%;
}
</style>
