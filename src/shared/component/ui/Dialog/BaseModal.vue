<template>
  <div class="modal-overlay" v-if="visible" @click.self="handleOverlayClick">
    <div class="modal-content">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { watch, onUnmounted } from 'vue'

const visible = defineModel({ default: false })

watch(visible, (newValue) => {
  if (newValue) {
    console.log(newValue)
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})

onUnmounted(() => {
  document.body.style.overflow = ''
})

const onClose = () => {
  visible.value = false
}

const handleOverlayClick = () => {
  onClose()
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.modal-content {
  background: #fff;
  padding: 2rem;
  border-radius: 4px;
  min-width: 300px;
}
</style>
