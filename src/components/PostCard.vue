<script setup lang="ts">
import type { BlogPost } from '@/types/blog'
import { formatDate } from '@/utils/date'
import TagBadge from './TagBadge.vue'

defineProps<{ post: BlogPost }>()
</script>

<template>
  <router-link :to="`/blog/${post.slug}`" class="block glass glass-card p-6 group cursor-pointer">
    <h3 class="text-lg font-bold mb-2 tracking-tight">{{ post.title }}</h3>
    <time class="text-sm text-black/40 dark:text-white/30">{{ formatDate(post.date) }}</time>
    <p class="mt-3 text-sm text-black/60 dark:text-white/50 leading-relaxed line-clamp-3">
      {{ post.excerpt }}
    </p>
    <div class="mt-4 flex flex-wrap gap-2">
      <TagBadge v-for="tag in post.tags" :key="tag" :tag="tag" />
    </div>
  </router-link>
</template>
