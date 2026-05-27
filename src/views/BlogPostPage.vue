<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { usePosts } from '@/composables/usePosts'
import { formatDate } from '@/utils/date'
import TagBadge from '@/components/TagBadge.vue'

const route = useRoute()
const slug = computed(() => route.params.slug as string)
const { postsBySlug } = usePosts()
const post = computed(() => postsBySlug[slug.value])
</script>

<template>
  <div class="max-w-3xl mx-auto">
    <!-- Not found -->
    <div v-if="!post" class="glass p-12 text-center space-y-4">
      <h1 class="text-2xl font-bold">Post Not Found</h1>
      <p class="text-black/50 dark:text-white/40">
        The post "<span class="font-medium">{{ slug }}</span>" does not exist.
      </p>
      <router-link
        to="/blog"
        class="inline-block text-blue-500 hover:text-blue-600 transition-colors"
      >
        &larr; Back to Blog
      </router-link>
    </div>

    <!-- Post content -->
    <article v-else class="space-y-8">
      <!-- Back link -->
      <router-link
        to="/blog"
        class="inline-block text-sm text-black/40 dark:text-white/30 hover:text-black/60 dark:hover:text-white/50 transition-colors"
      >
        &larr; Back to Blog
      </router-link>

      <!-- Post header -->
      <header class="glass glass-strong p-8">
        <h1 class="text-3xl font-extrabold tracking-tight leading-tight">
          {{ post.title }}
        </h1>
        <time class="mt-3 inline-block text-sm text-black/40 dark:text-white/30">
          {{ formatDate(post.date) }}
        </time>
        <div class="mt-4 flex flex-wrap gap-2">
          <TagBadge v-for="tag in post.tags" :key="tag" :tag="tag" />
        </div>
      </header>

      <!-- Post body -->
      <section class="glass p-8">
        <div class="markdown-body" v-html="post.contentHtml" />
      </section>

      <!-- Bottom nav -->
      <div class="text-center">
        <router-link
          to="/blog"
          class="inline-block text-sm text-blue-500 hover:text-blue-600 transition-colors"
        >
          &larr; Back to all posts
        </router-link>
      </div>
    </article>
  </div>
</template>
