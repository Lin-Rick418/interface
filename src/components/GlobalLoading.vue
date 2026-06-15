<script setup lang="ts">
import { useLoadingStore } from '../stores/loading'

const loadingStore = useLoadingStore()
</script>

<template>
  <Transition
    enter-active-class="transition-opacity duration-200 ease-in-out"
    leave-active-class="transition-opacity duration-200 ease-in-out"
    enter-from-class="opacity-0"
    leave-to-class="opacity-0"
  >
    <div
      v-if="loadingStore.isLoading"
      class="fixed inset-0 z-[9999] flex items-center justify-center bg-white/60 backdrop-blur-sm"
    >
      <div class="h-10 w-10 animate-spin rounded-full border-[3px] border-blue-600/15 border-t-blue-600" />
    </div>
  </Transition>
</template>
