<script setup lang="ts">
const model = defineModel<string>({ required: true })
</script>

<template>
  <div class="glass glass-subtle flex items-center gap-3 px-4 py-3">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      class="h-5 w-5 text-black/30 dark:text-white/30 shrink-0"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2"
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    </svg>
    <input
      v-model="model"
      type="text"
      placeholder="Search posts..."
      class="bg-transparent border-none outline-none flex-1 text-sm placeholder:text-black/30 dark:placeholder:text-white/25"
    />
  </div>
</template>
