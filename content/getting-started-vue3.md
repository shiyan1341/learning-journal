---
title: "Getting Started with Vue 3 Composition API"
date: 2026-05-15
tags: ["Vue", "JavaScript", "Frontend"]
excerpt: "A practical introduction to Vue 3's Composition API, understanding ref, reactive, computed, and watch with real-world examples."
---

## Why Composition API?

Vue 3 introduced the Composition API as an alternative to the Options API. It provides better logic reuse, type inference, and organization for complex components.

## Setup Script Syntax

The `<script setup>` syntax is the recommended way to use Composition API in Single File Components:

```vue
<script setup lang="ts">
import { ref, computed } from 'vue'

const count = ref(0)
const doubled = computed(() => count.value * 2)

function increment() {
  count.value++
}
</script>
```

## Reactive State with ref

`ref` is the primary way to create reactive state. It wraps values in a reactive reference:

```ts
const message = ref('Hello World')
console.log(message.value) // 'Hello World'
message.value = 'Updated!'  // triggers reactivity
```

## Computed Properties

Computed properties automatically track their dependencies and cache results:

```ts
const posts = ref([...])
const publishedPosts = computed(() =>
  posts.value.filter(p => !p.draft)
)
```

## Key Takeaways

- Use `ref` for primitive values and simple objects
- Use `computed` for derived state
- Composition API enables better code organization
- TypeScript support is excellent
