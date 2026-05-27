<script setup lang="ts">
defineProps<{
  tag: string
  active?: boolean
}>()
</script>

<template>
  <span
    class="inline-block px-3 py-1 text-xs font-medium rounded-full transition-colors"
    :class="
      active
        ? 'bg-black/10 dark:bg-white/20'
        : 'bg-black/5 dark:bg-white/8 text-black/50 dark:text-white/40'
    "
  >
    {{ tag }}
  </span>
</template>
