<script setup lang="ts">
import { computed } from 'vue'
import { usePosts } from '@/composables/usePosts'
import PostCard from '@/components/PostCard.vue'
import { bio } from '@/data/profile'

const { allPosts } = usePosts()
const recentPosts = computed(() => allPosts.slice(0, 4))
</script>

<template>
  <div class="space-y-12">
    <!-- Hero Section -->
    <section class="glass glass-strong p-8 sm:p-12 text-center">
      <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight">
        {{ bio.title }}
      </h1>
      <p class="mt-4 text-lg text-black/55 dark:text-white/45 max-w-2xl mx-auto leading-relaxed">
        {{ bio.description[0] }}
      </p>
    </section>

    <!-- Recent Posts -->
    <section>
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-2xl font-bold tracking-tight">Recent Posts</h2>
        <router-link
          to="/blog"
          class="text-sm font-medium text-blue-500 hover:text-blue-600 transition-colors"
        >
          View all &rarr;
        </router-link>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
        <PostCard v-for="post in recentPosts" :key="post.slug" :post="post" />
      </div>
    </section>

    <!-- Personal Intro -->
    <section class="glass p-8">
      <h2 class="text-xl font-bold mb-4 tracking-tight">About This Space</h2>
      <p class="text-black/60 dark:text-white/45 leading-relaxed">
        {{ bio.description[1] }}
      </p>
    </section>
  </div>
</template>
