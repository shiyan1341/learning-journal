<script setup lang="ts">
import { ref, computed } from 'vue'
import { usePosts } from '@/composables/usePosts'
import PostCard from '@/components/PostCard.vue'
import SearchBar from '@/components/SearchBar.vue'
import TagBadge from '@/components/TagBadge.vue'

const { allPosts, allTags } = usePosts()

const searchQuery = ref('')
const activeTag = ref<string | null>(null)

const filteredPosts = computed(() => {
  let result = allPosts
  if (activeTag.value) {
    result = result.filter((p) => p.tags.includes(activeTag.value!))
  }
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.trim().toLowerCase()
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q)
    )
  }
  return result
})

function toggleTag(tag: string) {
  activeTag.value = activeTag.value === tag ? null : tag
}
</script>

<template>
  <div class="space-y-8">
    <h1 class="text-3xl font-extrabold tracking-tight">Blog</h1>

    <!-- Search -->
    <SearchBar v-model="searchQuery" />

    <!-- Tag filters -->
    <div class="flex flex-wrap gap-2">
      <button
        v-for="{ tag, count } in allTags"
        :key="tag"
        class="cursor-pointer bg-transparent border-none p-0"
        @click="toggleTag(tag)"
      >
        <TagBadge :tag="`${tag} (${count})`" :active="activeTag === tag" />
      </button>
    </div>

    <!-- Posts grid -->
    <div
      v-if="filteredPosts.length > 0"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      <PostCard v-for="post in filteredPosts" :key="post.slug" :post="post" />
    </div>

    <!-- Empty state -->
    <div v-else class="glass p-12 text-center">
      <p class="text-lg text-black/40 dark:text-white/30">No posts found matching your search.</p>
      <button
        class="mt-4 text-sm text-blue-500 hover:text-blue-600 bg-transparent border-none cursor-pointer"
        @click="searchQuery = ''; activeTag = null"
      >
        Clear filters
      </button>
    </div>
  </div>
</template>
