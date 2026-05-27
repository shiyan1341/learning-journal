<script setup lang="ts">
import { ref } from 'vue'

const mobileMenuOpen = ref(false)
</script>

<template>
  <nav class="sticky top-0 z-50 glass glass-nav">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <router-link to="/" class="text-xl font-bold tracking-tight">
          My Learning Journal
        </router-link>

        <!-- Desktop nav -->
        <div class="hidden sm:flex items-center gap-8">
          <router-link to="/" class="nav-link">Home</router-link>
          <router-link to="/blog" class="nav-link">Blog</router-link>
          <router-link to="/about" class="nav-link">About</router-link>
        </div>

        <!-- Mobile menu button -->
        <button
          class="sm:hidden p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          @click="mobileMenuOpen = !mobileMenuOpen"
          aria-label="Toggle menu"
        >
          <svg
            v-if="!mobileMenuOpen"
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Mobile menu -->
      <div v-if="mobileMenuOpen" class="sm:hidden pb-4 flex flex-col gap-3">
        <router-link to="/" class="nav-link" @click="mobileMenuOpen = false">Home</router-link>
        <router-link to="/blog" class="nav-link" @click="mobileMenuOpen = false">Blog</router-link>
        <router-link to="/about" class="nav-link" @click="mobileMenuOpen = false">About</router-link>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.nav-link {
  font-size: 0.95rem;
  font-weight: 500;
  color: rgba(0, 0, 0, 0.65);
  text-decoration: none;
  transition: color 0.2s;
}

.nav-link:hover,
.nav-link.router-link-exact-active {
  color: rgba(0, 0, 0, 0.9);
}

@media (prefers-color-scheme: dark) {
  .nav-link {
    color: rgba(255, 255, 255, 0.65);
  }
  .nav-link:hover,
  .nav-link.router-link-exact-active {
    color: rgba(255, 255, 255, 0.9);
  }
}
</style>
