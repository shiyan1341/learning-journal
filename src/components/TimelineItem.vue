<script setup lang="ts">
defineProps<{
  year: string
  title: string
  description: string
}>()
</script>

<template>
  <div class="relative pl-8 pb-8 border-l-2 border-black/10 dark:border-white/10 last:pb-0">
    <div
      class="absolute left-0 top-0 w-3 h-3 -translate-x-[7px] rounded-full bg-black/20 dark:bg-white/20"
    />
    <span class="text-xs font-semibold uppercase tracking-wider text-black/35 dark:text-white/30">
      {{ year }}
    </span>
    <h4 class="mt-1 font-semibold">{{ title }}</h4>
    <p class="mt-1 text-sm text-black/55 dark:text-white/40">{{ description }}</p>
  </div>
</template>
