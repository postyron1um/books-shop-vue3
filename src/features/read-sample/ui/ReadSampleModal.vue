<template>
  <BaseModal v-if="isOpen" v-model="isOpen"> dsds </BaseModal>
</template>

<script setup lang="ts">
import BaseModal from '@/shared/component/ui/Dialog/BaseModal.vue'

const isOpen = defineModel({ default: false })

// TODO: Реализовать чтение открывка
</script>

<style scoped></style>
