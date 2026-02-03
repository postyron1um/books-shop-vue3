<template>
  <div class="read-sample">
    <ReadSampleButton @click="isOpen = true" />

    <ReadSampleModal v-if="isOpen" v-model="isOpen" :book-id="bookId" @close="closeReader" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import ReadSampleModal from './ReadSampleModal.vue'
import ReadSampleButton from './ReadSampleButton.vue'

defineProps<{ bookId: number }>()

const isOpen = ref(false)
const closeReader = () => (isOpen.value = false)
</script>
